import { NavLink, useNavigate } from "react-router-dom";
import { FiGrid, FiTruck, FiPlus, FiBarChart2, FiLogOut } from "react-icons/fi";
import { supabase } from "../../lib/supabaseClient.js";

const ADMIN_BASE = `${(import.meta.env.VITE_ADMIN_PATH || "/gxr-admin")}/app`;

function linkClass({ isActive }) {
  return `adminNavLink ${isActive ? "active" : ""}`;
}

export default function Sidebar({ onClose }) {
  const nav = useNavigate();

  async function logout() {
    await supabase.auth.signOut();
    nav(`${import.meta.env.VITE_ADMIN_PATH || "/gxr-admin"}`);
  }

  return (
    <aside className="adminSidebar">
      <div className="adminBrand">GLX<br />Glyrox<br />Admin</div>

      <nav className="adminNav">
        <NavLink to={`${ADMIN_BASE}/dashboard`} className={linkClass} onClick={onClose}>
          <FiGrid /> Dashboard
        </NavLink>

        <NavLink to={`${ADMIN_BASE}/shipments`} className={linkClass} onClick={onClose}>
          <FiTruck /> Shipments
        </NavLink>

        <NavLink to={`${ADMIN_BASE}/create`} className={linkClass} onClick={onClose}>
          <FiPlus /> Create shipment
        </NavLink>

        <NavLink to={`${ADMIN_BASE}/statistics`} className={linkClass} onClick={onClose}>
          <FiBarChart2 /> Statistics
        </NavLink>

        <button className="adminNavLink" onClick={logout}>
          <FiLogOut /> Logout
        </button>
      </nav>
    </aside>
  );
}
