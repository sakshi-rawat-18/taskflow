import { useState } from 'react';
import React from 'react';
import { useTheme } from '../context/ThemeContext';

const TaskCard = React.memo(({ task, onDelete, onToggle, onEdit }) => {
  const { colors } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);

  const priorityColor =
    task.priority === 'High'   ? 'red'    :
    task.priority === 'Medium' ? 'orange' : 'green';

  const handleSave = () => {
    if (editValue.trim() === "") return;
    onEdit(task.id, editValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(task.title);
    setIsEditing(false);
  };

  return (
    <li style={{
      marginBottom: "15px",
      padding: "10px",
      border: `1px solid ${colors.border}`,
      borderRadius: "8px",
      background: colors.cardBg,
      // completed task ka background thoda alag
      opacity: task.completed ? 0.75 : 1
    }}>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: 1 }}>

          {/* CHECKBOX — ye click karo to complete/uncomplete */}
          <input
            type="checkbox"
            checked={task.completed}
            onChange={onToggle}
            style={{ 
              width: "18px", 
              height: "18px", 
              cursor: "pointer",
              accentColor: "#4f46e5" // purple checkbox
            }}
          />

          {/* Title — edit mode ya normal mode */}
          {isEditing ? (
            <input
              value={editValue}
              onChange={e => setEditValue(e.target.value)}
              onKeyDown={e => {
                if (e.key === "Enter")  handleSave();
                if (e.key === "Escape") handleCancel();
              }}
              autoFocus
              style={{
                flex: 1,
                padding: "4px 8px",
                fontSize: "16px",
                borderRadius: "4px",
                border: "1px solid #4f46e5",
                background: colors.inputBg,
                color: colors.text
              }}
            />
          ) : (
            <span style={{
              textDecoration: task.completed ? "line-through" : "none",
              color: task.completed ? colors.secondaryText : colors.text,
              fontWeight: "bold",
              fontSize: "18px"
            }}>
              {task.title}
            </span>
          )}
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "6px", flexShrink: 0, marginLeft: "10px" }}>
          {isEditing ? (
            <>
              <button onClick={handleSave}
                style={{ color: "white", backgroundColor: "#16a34a", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}>
                Save
              </button>
              <button onClick={handleCancel}
                style={{ color: "white", backgroundColor: "#6b7280", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}>
                Cancel
              </button>
            </>
          ) : (
            <>
              <button onClick={() => setIsEditing(true)}
                style={{ color: "white", backgroundColor: "#4f46e5", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}>
                Edit
              </button>
              <button onClick={onDelete}
                style={{ color: "white", backgroundColor: "red", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}>
                Delete
              </button>
            </>
          )}
        </div>
      </div>

      {/* Priority aur Due Date */}
      <div style={{ fontSize: "14px", marginTop: "8px", marginLeft: "28px" }}>
        <span style={{ color: priorityColor, fontWeight: "bold", marginRight: "15px" }}>
          {task.priority} Priority
        </span>
        <span style={{ color: colors.secondaryText }}>
          Due: {task.dueDate}
        </span>
      </div>

    </li>
  );
});

export default TaskCard;