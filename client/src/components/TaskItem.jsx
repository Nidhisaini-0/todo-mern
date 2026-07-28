
import { useState } from "react";

function TaskItem({ task, onUpdateTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);

  const handleSave = () => {
    if (!editedTitle.trim()) {
      alert("Task title cannot be empty.");
      return;
    }

    onUpdateTask(task._id, {
      title: editedTitle,
      completed: task.completed,
    });

    setIsEditing(false);
  };

  const handleToggleComplete = () => {
    onUpdateTask(task._id, {
      title: task.title,
      completed: !task.completed,
    });
  };

  return (
    <div className="task-item">
      {isEditing ? (
        <>
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
          />

          <button onClick={handleSave}>Save</button>

          <button onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </>
      ) : (
        <>
          <div className="task-content">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={handleToggleComplete}
            />

            <span className={task.completed ? "completed" : ""}>
              {task.title}
            </span>
          </div>

          <div className="task-actions">
            <button onClick={() => setIsEditing(true)}>
              Edit
            </button>

            <button
              onClick={() => onDeleteTask(task._id)}
              className="delete-btn"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TaskItem;