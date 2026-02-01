import { Menu } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Topbar({ setOpen }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef();

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    setDropdownOpen(false);
    navigate("/");
  };

  return (
    <div className="h-16 bg-white shadow flex items-center justify-between lg:px-6 relative">
      <div className="flex items-center p-2 gap-4">
        <button className="lg:hidden" onClick={() => setOpen(true)}>
          <Menu size={24} />
        </button>
        <h2 className="text-xl font-semibold text-gray-700">Dashboard</h2>
      </div>

      <div className="flex items-center gap-3 relative">
        <input
          placeholder="Search..."
          className="border px-3 py-1.5 hover:bg-gray-100 rounded-lg focus:ring-2 focus:ring-indigo-500 transition"
        />

        <div
          className="w-9 h-9 cursor-pointer rounded-full bg-indigo-600 text-white flex items-center justify-center relative"
          onMouseEnter={() => setDropdownOpen(true)}
          onMouseLeave={() => setDropdownOpen(false)}
        >
          D
          {dropdownOpen && (
            <div
              ref={dropdownRef}
              className="absolute right-0 mt-19 w-40 bg-white shadow-lg rounded-lg border border-gray-200 overflow-hidden text-gray-700 z-50"
            >
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 hover:bg-indigo-500 hover:text-white transition"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
