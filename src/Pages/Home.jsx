import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TaskList from "../components/TaskList";

const Home = () => {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [
      {
        title: "Learn React",
        description: "Understand components, props and hooks"
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleEdit = (index) => {
    navigate(`/edit/${index}`,{ state: tasks[index] });
  };

  const handleDelete = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks.splice(index, 1);
    setTasks(updatedTasks);
  };

  return (
    <div style={{ padding: "1rem" }}>
      <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
};

export default Home;