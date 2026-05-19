import { useState } from "react";
import NewTaskForm from "./components/NewTaskForm";
import TaskList from "./components/TaskList";
import Footer from "./components/Footer";

export default function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      description: "Active task",
      done: false,
      createdAt: new Date(),
    },
  ]);

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      description: text,
      done: false,
      createdAt: new Date(),
    };

    setTasks([newTask, ...tasks]);
  };

  return (
    <section className="todoapp">
      <NewTaskForm onAdd={addTask} />
      <TaskList tasks={tasks} />
      <Footer />
    </section>
  );
}