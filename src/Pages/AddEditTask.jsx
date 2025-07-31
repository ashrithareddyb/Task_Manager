
  import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const AddEditTask = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const isEdit = Boolean(id);
  const taskIndex = isEdit ? parseInt(id) : -1;
  const taskToEdit = isEdit ? location.state : null;

  const handleAddTask = (newTask) => {
    const updated = [...tasks, newTask];
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
    navigate("/");
  };

  const handleEditTask = (updatedTask) => {
    const updated = tasks.map((task, index) =>
      index === taskIndex ? updatedTask : task
    );
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
    navigate("/");
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>{isEdit ? "Edit Task" : "Add Task"}</h2>
      <TaskForm
        onSubmit={isEdit ? handleEditTask : handleAddTask}
        initialData={taskToEdit}
      />
    </div>
  );
};

export default AddEditTask;
