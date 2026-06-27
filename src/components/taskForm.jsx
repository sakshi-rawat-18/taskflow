import { useState } from 'react';

const TaskForm = ({ onAddTask }) => {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (title.trim() === "") {
      setError("Error: Task title cannot be empty!");
      return; 
    }
    if (dueDate === "") {
      setError("Error: Please select a due date!");
      return;
    }

    setError("");

    // Send the safe, validated data back up to the parent!
    onAddTask({ title, priority, dueDate });

    // Reset the form
    setTitle("");
    setPriority("Medium");
    setDueDate("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px", padding: "15px", backgroundColor: "#f9f9f9", borderRadius: "8px" }}>
      {error && <p style={{ color: "red", margin: "0", fontWeight: "bold" }}>{error}</p>}

      <input 
        type="text" 
        placeholder="What needs to be done?" 
        value={title}
        onChange={(e) => setTitle(e.target.value)} 
        style={{ padding: "8px" }}
      />

      <div style={{ display: "flex", gap: "10px" }}>
        <select value={priority} onChange={(e) => setPriority(e.target.value)} style={{ padding: "8px", flex: 1 }}>
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>

        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} style={{ padding: "8px", flex: 1 }} />
      </div>

      <button type="submit" style={{ padding: "10px", backgroundColor: "blue", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold" }}>
        Add Task
      </button>
    </form>
  );
};

export default TaskForm;