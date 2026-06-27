import { useState, useEffect } from 'react';
import TaskCard from '../components/TaskCard';
 
const Completed = () => {
  const [completedTasks, setCompletedTasks] = useState([]);
 
  useEffect(() => {
    // localStorage se saari tasks lo
    const saved = localStorage.getItem("taskflow-tasks");
    if (saved) {
      const allTasks = JSON.parse(saved);
      // sirf completed wali filter karo
      const done = allTasks.filter(task => task.completed);
      setCompletedTasks(done);
    }
  }, []); // sirf ek baar — page load pe
 
  return (
    <div style={{ padding: "0 24px", maxWidth: "500px" }}>
      <h2>Completed Tasks</h2>
 
      {completedTasks.length === 0 ? (
        <p style={{ color: "gray", fontStyle: "italic" }}>
            No completed tasks found.
        </p>
      ) : (
        <ul style={{ listStyleType: "none", padding: 0 }}>
          {completedTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={() => {}}   // is page pe delete nahi hoga
              onToggle={() => {}}   // is page pe toggle nahi hoga
            />
          ))}
        </ul>
      )}
    </div>
  );
};
 
export default Completed;