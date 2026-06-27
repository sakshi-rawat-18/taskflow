import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext'; // ← NAYA
 
const Header = () => {
  const location = useLocation();
  const { theme, toggleTheme, colors } = useTheme(); // ← NAYA
 
  const linkStyle = (path) => ({
    marginRight: "16px",
    textDecoration: "none",
    fontWeight: location.pathname === path ? "bold" : "normal",
    color: location.pathname === path ? "#4f46e5" : colors.text,
    borderBottom: location.pathname === path ? "2px solid #4f46e5" : "none",
    paddingBottom: "4px"
  });
 
  return (
    <header style={{
      padding: "16px 24px",
      borderBottom: `1px solid ${colors.border}`,
      marginBottom: "24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: colors.headerBg,   // ← theme ke hisaab se
      transition: "all 0.3s ease"
    }}>
      <h1 style={{ margin: 0, fontSize: "20px", color: colors.text }}>
        TaskFlow
      </h1>
 
      <nav style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <Link to="/"          style={linkStyle("/")}>Home</Link>
        <Link to="/completed" style={linkStyle("/completed")}>Completed</Link>
        <Link to="/settings"  style={linkStyle("/settings")}>Settings</Link>
 
        {/* Dark mode toggle button */}
        <button
          onClick={toggleTheme}
          style={{
            marginLeft: "16px",
            padding: "6px 14px",
            borderRadius: "20px",
            border: `1px solid ${colors.border}`,
            background: theme === "dark" ? "#4f46e5" : "#f3f4f6",
            color: theme === "dark" ? "white" : "#111",
            cursor: "pointer",
            fontSize: "14px",
            transition: "all 0.3s ease"
          }}
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          {/* light mode mein "Dark" dikhao — switch karne ke liye */}
          {/* dark mode mein "Light" dikhao — switch karne ke liye */}
        </button>
      </nav>
    </header>
  );
};
 
export default Header;