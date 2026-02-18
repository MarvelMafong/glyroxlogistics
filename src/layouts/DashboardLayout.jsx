import { Outlet } from "react-router-dom";
import Sidebar from "../components/dashboard/Sidebar";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import Footer from "../components/common/Footer";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Sidebar only dark */}
      <Sidebar />

      {/* Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader />
        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
