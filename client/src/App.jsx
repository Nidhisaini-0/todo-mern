import { useEffect, useState } from "react";
import api from "./services/api";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);

  
  // Add task
  const addTask = async (title) => {
    try {
      const response = await api.post("/tasks", {
        title,
      });

      setTasks((prevTasks) => [response.data, ...prevTasks]);
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  // Update task
  const updateTask = async (id, updatedTask) => {
    try {
      const response = await api.put(`/tasks/${id}`, updatedTask);

      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task._id === id ? response.data : task
        )
      );
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);

      setTasks((prevTasks) =>
        prevTasks.filter((task) => task._id !== id)
      );
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

   // Fetch all tasks
  useEffect(() => {
  const loadTasks = async () => {
    try {
      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  loadTasks();
}, []);

  return (
    <div className="container">
      <h1>MERN Todo App</h1>

      <TaskForm onAddTask={addTask} />

      <TaskList
        tasks={tasks}
        onUpdateTask={updateTask}
        onDeleteTask={deleteTask}
      />
    </div>
  );
}

export default App;