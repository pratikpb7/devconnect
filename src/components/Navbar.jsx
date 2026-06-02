import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  const { users } = useContext(UserContext);
  const { isAuthenticated, setIsAuthenticated } = useContext(AuthContext);
  const navLinks = isAuthenticated
    ? [
        { id: 1, path: "/", label: "Home" },
        { id: 3, path: "/dashboard", label: "Dashboard" },
        { id: 4, path: "/users", label: "Users" },
        { id: 5, path: "/add-user", label: "Add User" },
      ]
    : [
        { id: 1, path: "/", label: "Home" },
        { id: 2, path: "/login", label: "Login" },
      ];
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    setIsAuthenticated(false);
  };

  return (
    <nav
      className={`
      ${darkMode ? "bg-zinc-900 border-zinc-800 text-white" : "bg-white border-gray-100 text-black"}
      px-4 md:px-6 py-3
    `}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-2xl font-bold">DevConnect App</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.id}
              to={link.path}
              className={({ isActive }) =>
                `
              transition duration-300 text-lg
              ${
                isActive
                  ? "text-blue-400"
                  : darkMode
                    ? "text-white hover:text-blue-400"
                    : "text-black hover:text-blue-600"
              }
            `
              }
            >
              {link.label}
            </NavLink>
          ))}

          <button
            className={`px-4 py-2 rounded-lg transition ${
              darkMode ? "bg-white text-black" : "bg-black text-white"
            }`}
            onClick={() => setDarkMode(!darkMode)}
          >
            Theme
          </button>

          {isAuthenticated && (
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg"
            >
              Logout
            </button>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center gap-4 mt-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.id}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `
              transition duration-300
              ${
                isActive
                  ? "text-blue-400"
                  : darkMode
                    ? "text-white hover:text-blue-400"
                    : "text-black hover:text-blue-600"
              }
            `
              }
            >
              {link.label}
            </NavLink>
          ))}

          <button
            className={`px-4 py-2 rounded-lg transition ${
              darkMode ? "bg-white text-black" : "bg-black text-white"
            }`}
            onClick={() => setDarkMode(!darkMode)}
          >
            Theme
          </button>

          {isAuthenticated && (
            <button
              onClick={() => {
                handleLogout();
                setMenuOpen(false);
              }}
              className="bg-red-500 text-white px-4 py-2 rounded-lg"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
