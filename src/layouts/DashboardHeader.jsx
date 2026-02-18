import { FiMenu } from "react-icons/fi";

export default function DashboardHeader({ onMenu }) {
  return (
    <header className="h-14 bg-white border-b border-slate-200 flex items-center px-4 md:px-6 justify-between">
      {/* Mobile menu */}
      <button
        onClick={onMenu}
        className="lg:hidden text-slate-700 hover:text-slate-900"
      >
        <FiMenu size={22} />
      </button>

      <h1 className="text-sm font-medium text-slate-700">
        Welcome back 👋
      </h1>
    </header>
  );
}
