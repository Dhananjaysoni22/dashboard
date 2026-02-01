import { Link } from "react-router-dom";
import { Home, User, Settings, BarChart, X } from "lucide-react";

export default function Sidebar({ open, setOpen }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        className={`fixed lg:static z-40 top-0 left-0 h-full w-64 bg-gray-900 text-gray-200 transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 flex flex-col`}
      >
        <div className="p-5 flex justify-between items-center border-b border-gray-800">
          <h1 className="text-xl font-bold">MyDashboard</h1>
          <button className="lg:hidden" onClick={() => setOpen(false)}>
            <X size={22} />
          </button>
        </div>

        <nav className="p-4 space-y-2 flex-1">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800"
          >
            <Home size={18} /> Dashboard
          </Link>
          <Link className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800">
            <User size={18} /> Users
          </Link>
          <Link className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800">
            <BarChart size={18} /> Analytics
          </Link>
          <Link className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800">
            <Settings size={18} /> Settings
          </Link>
        </nav>

        <div className="p-4 border-t border-gray-800 text-sm text-gray-400">
          Microsoft @ 2026
        </div>
      </div>
    </>
  );
}
