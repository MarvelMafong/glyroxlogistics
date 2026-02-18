import { Helmet } from "react-helmet-async";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient.js";
import { FiPlus, FiSearch } from "react-icons/fi";

const ADMIN_BASE = import.meta.env.VITE_ADMIN_PATH || "/gxr-admin";

export default function AdminShipments() {
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState("");

  async function load() {
    setLoading(true);
    const { data, error } = await supabase
      .from("shipments")
      .select("id, tracking_number, client_name, client_email, status, created_at")
      .is("deleted_at", null)
      .order("created_at", { ascending: false })
      .limit(200);

    if (!error) setRows(data || []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return rows;
    return rows.filter((s) => {
      return (
        (s.tracking_number || "").toLowerCase().includes(t) ||
        (s.client_name || "").toLowerCase().includes(t) ||
        (s.client_email || "").toLowerCase().includes(t) ||
        (s.status || "").toLowerCase().includes(t)
      );
    });
  }, [rows, q]);

  return (
    <>
      <Helmet>
        <title>Shipments | Glyrox Admin</title>
      </Helmet>

      <div className="adminPageHead">
        <div>
          <h1 className="adminTitle">Shipments</h1>
          <p className="adminSub">Search, open details, edit, download PDF, or delete.</p>
        </div>

        <Link className="btn btn-primary" to={`${ADMIN_BASE}/app/create`}>
          <FiPlus /> Create shipment
        </Link>
      </div>

      <div className="card adminCardPad" style={{ display: "grid", gap: 10 }}>
        <div className="adminSearchRow">
          <FiSearch />
          <input
            className="input"
            placeholder="Search by tracking, client, email, status..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button className="btn btn-ghost" onClick={load} type="button">
            Refresh
          </button>
        </div>

        {loading ? (
          <div style={{ color: "var(--a-muted)" }}>Loading…</div>
        ) : filtered.length ? (
          <div className="adminList">
            {filtered.map((s) => (
              <Link key={s.id} className="adminListRow" to={`${ADMIN_BASE}/app/shipments/${s.id}`}>
                <div>
                  <div className="adminRowTitle">{s.tracking_number}</div>
                  <div className="adminRowMeta">
                    {s.client_name || "Client"} • {s.client_email || "—"} •{" "}
                    {new Date(s.created_at).toLocaleString()}
                  </div>
                </div>
                <div className="adminRowStatus">{s.status || "In transit"}</div>
              </Link>
            ))}
          </div>
        ) : (
          <div style={{ color: "var(--a-muted)" }}>No shipments found.</div>
        )}
      </div>
    </>
  );
}
