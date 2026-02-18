import { Helmet } from "react-helmet-async";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "../../lib/supabaseClient.js";

function startOfDay(d) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

// ✅ label like: "Tue 16/02"
function fmtDayLabel(d) {
  const x = new Date(d);
  const wd = x.toLocaleDateString(undefined, { weekday: "short" }); // Mon, Tue...
  const dd = String(x.getDate()).padStart(2, "0");
  const mm = String(x.getMonth() + 1).padStart(2, "0");
  return `${wd} ${dd}/${mm}`;
}

function linePath(points, w, h, pad = 18) {
  if (!points.length) return "";
  const maxY = Math.max(...points.map((p) => p.y), 1);
  const minY = 0;

  const xStep = points.length === 1 ? 0 : (w - pad * 2) / (points.length - 1);

  const toX = (i) => pad + i * xStep;
  const toY = (y) => {
    const t = (y - minY) / (maxY - minY || 1);
    return h - pad - t * (h - pad * 2);
  };

  return points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${toX(i).toFixed(1)} ${toY(p.y).toFixed(1)}`)
    .join(" ");
}

export default function AdminStats() {
  const [mode, setMode] = useState("daily"); // daily | weekly | monthly
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(true);

  // ✅ real DB counts (not derived from loaded rows)
  const [summary, setSummary] = useState({ total: 0, delivered: 0, inTransit: 0 });

  async function load() {
    setBusy(true);
    setErr("");

    // ✅ chart rows from DB, exclude deleted if you use soft delete
    const { data, error } = await supabase
      .from("shipments")
      .select("id, status, created_at")
      .is("deleted_at", null)
      .order("created_at", { ascending: true })
      .limit(5000);

    setBusy(false);

    if (error) setErr(error.message);
    else setRows(data || []);
  }

  async function loadCounts() {
    // ✅ totals from DB
    const { count: totalCount, error: e1 } = await supabase
      .from("shipments")
      .select("id", { count: "exact", head: true })
      .is("deleted_at", null);

    const { count: deliveredCount, error: e2 } = await supabase
      .from("shipments")
      .select("id", { count: "exact", head: true })
      .is("deleted_at", null)
      .eq("status", "Delivered");

    const { count: inTransitCount, error: e3 } = await supabase
      .from("shipments")
      .select("id", { count: "exact", head: true })
      .is("deleted_at", null)
      .eq("status", "In transit");

    // don’t block the page if counts fail; just show 0 + keep error if present
    const anyErr = e1 || e2 || e3;
    if (anyErr && !err) setErr(anyErr.message);

    setSummary({
      total: totalCount || 0,
      delivered: deliveredCount || 0,
      inTransit: inTransitCount || 0,
    });
  }

  useEffect(() => {
    load();
    loadCounts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const points = useMemo(() => {
    const now = new Date();
    const base = startOfDay(now);

    let days = 14;
    if (mode === "weekly") days = 56;
    if (mode === "monthly") days = 180;

    const start = new Date(base);
    start.setDate(start.getDate() - (days - 1));

    // bucket by day
    const buckets = new Map();
    for (let i = 0; i < days; i++) {
      const d = new Date(start);
      d.setDate(d.getDate() + i);
      buckets.set(d.toISOString().slice(0, 10), 0);
    }

    for (const r of rows) {
      if (!r.created_at) continue;
      const key = new Date(r.created_at).toISOString().slice(0, 10);
      if (buckets.has(key)) buckets.set(key, (buckets.get(key) || 0) + 1);
    }

    const out = Array.from(buckets.entries()).map(([k, v]) => ({
      x: k,
      y: v,
      label: fmtDayLabel(k), // ✅ weekday + date
    }));

    // weekly/monthly: keep labels readable
    if (mode !== "daily") {
      return out.filter((_, i) => i % (mode === "weekly" ? 7 : 14) === 0);
    }
    return out;
  }, [rows, mode]);

  const w = 760;
  const h = 240;
  const d = useMemo(() => linePath(points, w, h), [points]);

  return (
    <>
      <Helmet>
        <title>Statistics | Glyrox Admin</title>
      </Helmet>

      <div className="adminPage">
        <div className="adminPageHead">
          <h1 className="adminTitle">Statistics</h1>
          <p className="adminSub">Daily, weekly, monthly shipment performance.</p>
        </div>

        <div className="adminCard">
          <div className="adminTabs">
            <button className={`tab ${mode === "daily" ? "active" : ""}`} onClick={() => setMode("daily")}>
              Daily
            </button>
            <button className={`tab ${mode === "weekly" ? "active" : ""}`} onClick={() => setMode("weekly")}>
              Weekly
            </button>
            <button className={`tab ${mode === "monthly" ? "active" : ""}`} onClick={() => setMode("monthly")}>
              Monthly
            </button>

            <div className="adminStatsMini">
              <div>
                <div className="muted small">Total</div>
                <div className="adminStrong">{summary.total}</div>
              </div>
              <div>
                <div className="muted small">Delivered</div>
                <div className="adminStrong">{summary.delivered}</div>
              </div>
              <div>
                <div className="muted small">In transit</div>
                <div className="adminStrong">{summary.inTransit}</div>
              </div>
            </div>
          </div>

          {busy ? <p className="muted">Loading…</p> : null}
          {err ? <p className="adminError">{err}</p> : null}

          {!busy ? (
            <div className="chartBox">
              <svg viewBox={`0 0 ${w} ${h}`} className="chartSvg" role="img" aria-label="Shipments chart">
                {/* grid */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <line key={i} x1="18" x2={w - 18} y1={18 + i * 50} y2={18 + i * 50} className="chartGrid" />
                ))}

                {/* line */}
                <path d={d} className="chartLine" fill="none" strokeWidth="3" />

                {/* points */}
                {points.map((p, i) => {
                  const maxY = Math.max(...points.map((x) => x.y), 1);
                  const x = 18 + (points.length === 1 ? 0 : (w - 36) * (i / (points.length - 1)));
                  const y = h - 18 - (p.y / maxY) * (h - 36);
                  return <circle key={p.x} cx={x} cy={y} r="4" className="chartDot" />;
                })}
              </svg>

              {/* ✅ weekday + date labels */}
              <div className="chartLabels">
                {points.map((p) => (
                  <div key={p.x} className="chartLabel" title={p.x}>
                    {p.label}
                  </div>
                ))}
              </div>

              <p className="muted small" style={{ marginTop: 10 }}>
                Tip: chart is based on shipment <b>created_at</b> (excluding deleted_at rows).
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}
