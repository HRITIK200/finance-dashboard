import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Navbar = ({ dark, setDark }) => {
  const { role, setRole } = useContext(AppContext);

  return (
    <div className="flex justify-between items-center px-6 py-4 bg-white dark:bg-gray-800 dark:text-white shadow-md">

      <h1 className="text-2xl font-bold text-blue-600">
        💰 Finance Dashboard
      </h1>

      <div className="flex items-center gap-3">
        {/* Role Switch */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border px-3 py-1 rounded-lg text-black"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDark(!dark)}
          className="border px-3 py-1 rounded-lg"
        >
          {dark ? "☀️" : "🌙"}
        </button>
      </div>

    </div>
  );
};

export default Navbar;