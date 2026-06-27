import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext'; // ← NAYA
 
const Settings = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme, colors } = useTheme(); // ← NAYA
 
  const clearAllTasks = () => {
    localStorage.removeItem("taskflow-tasks");
    alert("All tasks cleared!");
    navigate("/");
  };
 
  return (
    <div style={{ padding: "0 24px", maxWidth: "500px" }}>
      <h2 style={{ color: colors.text }}>Settings</h2>
 
      {/* Theme toggle card */}
      <div style={{
        border: `1px solid ${colors.border}`,
        borderRadius: "8px",
        padding: "16px",
        marginBottom: "16px",
        background: colors.cardBg
      }}>
        <h3 style={{ marginTop: 0, color: colors.text }}>Theme</h3>
        <p style={{ color: colors.secondaryText, fontSize: "14px" }}>
          now: {theme === "light" ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </p>
        <button
          onClick={toggleTheme}
          style={{
            padding: "8px 16px",
            backgroundColor: "#4f46e5",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          {theme === "light" ? "🌙 Dark Mode on " : "☀️ Light Mode on "}
        </button>
      </div>
 
      {/* Clear tasks card */}
      <div style={{
        border: `1px solid ${colors.border}`,
        borderRadius: "8px",
        padding: "16px",
        marginBottom: "16px",
        background: colors.cardBg
      }}>
        <h3 style={{ marginTop: 0, color: colors.text }}>Data</h3>
        <p style={{ color: colors.secondaryText, fontSize: "14px" }}>
          Clear all your tasks from local storage.
        </p>
        <button
          onClick={clearAllTasks}
          style={{
            padding: "8px 16px",
            backgroundColor: "#ef4444",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Clear All Tasks
        </button>
      </div>
 
      {/* About card */}
      <div style={{
        border: `1px solid ${colors.border}`,
        borderRadius: "8px",
        padding: "16px",
        background: colors.cardBg
      }}>
        <h3 style={{ marginTop: 0, color: colors.text }}>About</h3>
        <p style={{ color: colors.secondaryText, fontSize: "14px", margin: 0 }}>
          TaskFlow v1.0 — React Internship Project
        </p>
      </div>
    </div>
  );
};
 
export default Settings;