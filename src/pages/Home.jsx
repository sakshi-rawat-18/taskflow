// pages/Home.jsx — Day 10 updated
import { useState, useEffect } from 'react';
import TaskList from "../components/tasklist";
import { fetchTodos } from "../services/api"; // api.js se import

const Home = () => {

  // ── 3 states — API ke liye ──────────────────────────────
  const [apiTasks, setApiTasks] = useState([]);   // API se aaye tasks
  const [loading, setLoading]   = useState(false); // data aa raha hai?
  const [error, setError]       = useState(null);  // koi error?

  // ── useEffect — component load hone pe API call karo ────
  useEffect(() => {

    // async function seedha useEffect mein nahi likhte
    // isliye andar define karke turant call karte hain
    const loadTodos = async () => {
      setLoading(true);  // loading shuru

      try {
        const todos = await fetchTodos(); // api.js ka function call karo
        setApiTasks(todos);               // data aa gaya — state mein daalo

      } catch (err) {
        setError(err.message); // kuch galat hua — error state mein daalo

      } finally {
        setLoading(false); // loading khatam — error ho ya na ho
        // finally hamesha chalta hai
      }
    };

    loadTodos(); // define kiya, ab call karo

  }, []); // khaali array — sirf ek baar, mount pe

  // ── Loading state ────────────────────────────────────────
  const renderApiSection = () => {
    if (loading) {
      return (
        <p style={{ color: "gray", fontStyle: "italic" }}>
          ⏳ Tasks load ho rahe hain...
        </p>
      );
    }

    if (error) {
      return (
        <p style={{ color: "red" }}>
          ❌ Error: {error}
        </p>
      );
    }

    // data aa gaya — list dikhao
    return (
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {apiTasks.map(todo => (
          <li
            key={todo.id}
            style={{
              padding: "10px 14px",
              marginBottom: "8px",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              // completed task ka background alag
              background: todo.completed ? "#f0fdf4" : "white"
            }}
          >
            {/* completed hai toh ✅ nahi toh ⬜ */}
            <span>{todo.completed ? "✅" : "⬜"}</span>
            <span style={{
              textDecoration: todo.completed ? "line-through" : "none",
              color: todo.completed ? "gray" : "black"
            }}>
              {todo.todo}
            </span>
          </li>
        ))}
      </ul>
    );
  };

  // ── JSX ──────────────────────────────────────────────────
  return (
    <div style={{ padding: "0 24px" }}>

      {/* Section 1 — Tera local TaskList — same as before */}
      <TaskList />

      {/* Divider */}
      <hr style={{ margin: "32px 0", borderColor: "#e5e7eb" }} />

      {/* Section 2 — API se aaye tasks */}
      <div style={{ maxWidth: "500px" }}>
        <h2 style={{ marginBottom: "16px" }}>
          📡 API Tasks (dummyjson)
        </h2>
        {renderApiSection()}
      </div>

    </div>
  );
};

export default Home;