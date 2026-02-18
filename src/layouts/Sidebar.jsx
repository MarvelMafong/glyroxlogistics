import { NavLink, useNavigate } from "react-router-dom";
import { FiGrid, FiTruck, FiPlusCircle, FiBarChart2, FiLogOut, FiX } from "react-icons/fi";
import { supabase } from "../../lib/supabaseClient.js";

const ADMIN_BASE = import.meta.env.VITE_ADMIN_PATH || "/gxr-admin";

function linkClass({ isActive }) {
  return `adminNavLink ${isActive ? "active" : ""}`;
}

export default function Sidebar({ open, onClose }) {
  const nav = useNavigate();

  async function logout() {
    await supabase.auth.signOut();
    nav(ADMIN_BASE);
  }

  return (
    <aside className={`adminSidebar ${open ? "open" : ""}`}>
      <div className="adminSidebarTop">
        <div className="adminBrand">
          <div className="adminBrandMark">GLX</div>
          <div>
            <div className="adminBrandName">Glyrox</div>
            <div className="adminBrandSub">Admin</div>
          </div>
        </div>

        <button className="adminSidebarClose" onClick={onClose} aria-label="Close menu">
          <FiX />
        </button>
      </div>

      <nav className="adminNav">
        <NavLink to={`${ADMIN_BASE}/app/dashboard`} className={linkClass} onClick={onClose}>
          <FiGrid /> Dashboard
        </NavLink>

        <NavLink to={`${ADMIN_BASE}/app/shipments`} className={linkClass} onClick={onClose}>
          <FiTruck /> Shipments
        </NavLink>

        <NavLink to={`${ADMIN_BASE}/app/create`} className={linkClass} onClick={onClose}>
          <FiPlusCircle /> Create shipment
        </NavLink>

        <NavLink to={`${ADMIN_BASE}/app/statistics`} className={linkClass} onClick={onClose}>
          <FiBarChart2 /> Statistics
        </NavLink>
      </nav>

      <div className="adminSidebarBottom">
        <button className="adminLogout" onClick={logout}>
          <FiLogOut /> Logout
        </button>
      </div>
    </aside>
  );
}
