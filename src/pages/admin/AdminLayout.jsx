import { Outlet } from "react-router-dom";
import { useState } from "react";
import Sidebar from "../../components/dashboard/Sidebar.jsx";
import "./Admin.css";

export default function AdminLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="adminShell">
      <Sidebar open={open} onClose={() => setOpen(false)} />

      <div className="adminMain">
        <div className="adminTopbar">
          <button className="adminHamburger" onClick={() => setOpen(true)} aria-label="Open menu">
            ☰
          </button>
          <div className="adminTopbarTitle">Glyrox Admin</div>
        </div>

        <div className="adminContent">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
