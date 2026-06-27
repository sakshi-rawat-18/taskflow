import { useState, useEffect } from 'react';
import TaskForm from './TaskForm';
import TaskCard from './TaskCard';
import SearchBar from './SearchBar';
import Stats from './Stats'; // ← NAYA
 
const TaskList = () => {
  const [tasks, setTasks]   = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [isLoaded, setIsLoaded] = useState(false);
 
  // localStorage — same as before
  useEffect(() => {
    const saved = localStorage.getItem("taskflow-tasks");
    if (saved) setTasks(JSON.parse(saved));
    setIsLoaded(true);
  }, []);
 
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("taskflow-tasks", JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);
 
  // visibleTasks — same as before
  const visibleTasks = tasks
    .filter(task => {
      if (filter === "all")       return true;
      if (filter === "completed") return task.completed;
      if (filter === "pending")   return !task.completed;
    })
    .filter(task =>
      task.title.toLowerCase().includes(search.toLowerCase())
    );
 
  // Actions — same as before
  const handleAddTask = (newTaskData) => {
    const newTask = {
      id: Date.now(),
      title: newTaskData.title,
      priority: newTaskData.priority,
      dueDate: newTaskData.dueDate,
      completed: false
    };
    setTasks([...tasks, newTask]);
  };
 
  const deleteTask = (idToDelete) => {
    setTasks(tasks.filter(task => task.id !== idToDelete));
  };
 
  const toggleComplete = (idToToggle) => {
    setTasks(tasks.map(task =>
      task.id === idToToggle ? { ...task, completed: !task.completed } : task
    ));
  };
 
  // ← NAYA: Edit task function
  // id dhundo — sirf us task ka title update karo
  const editTask = (idToEdit, newTitle) => {
    setTasks(tasks.map(task =>
      task.id === idToEdit
        ? { ...task, title: newTitle } // is task ka title badlo
        : task                          // baaki same rakho
    ));
  };
 
  return (
    <div style={{ maxWidth: "500px", fontFamily: "sans-serif" }}>
 
      <TaskForm onAddTask={handleAddTask} />
 
      {/* ← NAYA: Stats component — tasks prop pass karo */}
      {/* tasks pass kiya — poori list ke stats dikhane ke liye */}
      {/* visibleTasks nahi — warna filter hone pe stats galat honge */}
      <Stats tasks={tasks} />
 
      <SearchBar
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
      />
 
      {visibleTasks.length === 0 ? (
        <p style={{ color: "gray", fontStyle: "italic" }}>No Tasks Found.</p>
      ) : (
        <ul style={{ listStyleType: "none", padding: 0 }}>
          {visibleTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={() => deleteTask(task.id)}
              onToggle={() => toggleComplete(task.id)}
              onEdit={editTask} // ← NAYA: edit function pass karo
            />
          ))}
        </ul>
      )}
 
    </div>
  );
};
 
export default TaskList;