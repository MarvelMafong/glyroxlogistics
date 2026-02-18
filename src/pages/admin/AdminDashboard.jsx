import { useEffect, useMemo, useState } from "react";
import { supabase } from "../../lib/supabaseClient.js";
import { Link } from "react-router-dom";

const ADMIN_BASE = import.meta.env.VITE_ADMIN_PATH || "/gxr-admin";

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [recent, setRecent] = useState([]);
  const [counts, setCounts] = useState({
    total: 0,
    in_transit: 0,
    delivered: 0,
    exception: 0,
    pending: 0,
  });

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);

      // ✅ REAL TOTAL COUNT (ignores pagination)
      const { count: totalCount, error: totalErr } = await supabase
        .from("shipments")
        .select("id", { count: "exact", head: true })
        .is("deleted_at", null);

      // ✅ status counts
      const statusBuckets = ["In transit", "Delivered", "Exception", "Pending"];
      const bucketCounts = {};

      for (const st of statusBuckets) {
        const { count, error } = await supabase
          .from("shipments")
          .select("id", { count: "exact", head: true })
          .is("deleted_at", null)
          .eq("status", st);

        if (!error) bucketCounts[st] = count || 0;
      }

      // ✅ recent shipments list
      const { data: recentData } = await supabase
        .from("shipments")
        .select("id, tracking_number, status, created_at")
        .is("deleted_at", null)
        .order("created_at", { ascending: false })
        .limit(8);

      if (!mounted) return;

      if (!totalErr) {
        setCounts({
          total: totalCount || 0,
          in_transit: bucketCounts["In transit"] || 0,
          delivered: bucketCounts["Delivered"] || 0,
          exception: bucketCounts["Exception"] || 0,
          pending: bucketCounts["Pending"] || 0,
        });
      }

      setRecent(recentData || []);
      setLoading(false);
    }

    load();
    return () => (mounted = false);
  }, []);

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div>
        <h1 style={{ margin: 0 }}>Dashboard</h1>
        <p style={{ marginTop: 6, color: "var(--a-muted)" }}>
          Real totals from the database (not limited list length).
        </p>
      </div>

      <div className="adminStatsGrid">
        <Stat title="Total shipments" value={counts.total} />
        <Stat title="In transit" value={counts.in_transit} />
        <Stat title="Delivered" value={counts.delivered} />
        <Stat title="Exceptions" value={counts.exception} />
      </div>

      <div className="card adminCardPad">
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
          <h3 style={{ margin: 0 }}>Recent shipments</h3>
          <Link className="btn btn-ghost" to={`${ADMIN_BASE}/app/shipments`}>
            View all
          </Link>
        </div>

        <div style={{ marginTop: 10 }}>
          {loading ? (
            <div style={{ color: "var(--a-muted)" }}>Loading…</div>
          ) : recent.length ? (
            <div style={{ display: "grid", gap: 8 }}>
              {recent.map((s) => (
                <Link
                  key={s.id}
                  to={`${ADMIN_BASE}/app/shipments/${s.id}`}
                  className="adminRowLink"
                >
                  <div>
                    <div style={{ fontWeight: 900 }}>{s.tracking_number}</div>
                    <div style={{ fontSize: 12, color: "var(--a-muted)" }}>
                      {new Date(s.created_at).toLocaleString()}
                    </div>
                  </div>
                  <div style={{ fontWeight: 900 }}>{s.status || "In transit"}</div>
                </Link>
              ))}
            </div>
          ) : (
            <div style={{ color: "var(--a-muted)" }}>No shipments yet. Create one.</div>
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({ title, value }) {
  return (
    <div className="card adminCardPad">
      <div style={{ color: "var(--a-muted)", fontSize: 12 }}>{title}</div>
      <div style={{ fontSize: 22, fontWeight: 900, marginTop: 4 }}>{value}</div>
    </div>
  );
}
