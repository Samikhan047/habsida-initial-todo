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
      editing: false,
      createdAt: new Date(),
    },
  ]);

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      description: text,
      done: false,
      editing: false,
      createdAt: new Date(),
    };

    setTasks([newTask, ...tasks]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  };

  const editTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, editing: true }
          : { ...task, editing: false }
      )
    );
  };

  const updateTask = (id, newText) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              description: newText,
              editing: false,
            }
          : task
      )
    );
  };

  return (
    <section className="todoapp">
      <NewTaskForm onAdd={addTask} />

      <TaskList
        tasks={tasks}
        onDelete={deleteTask}
        onToggle={toggleTask}
        onEdit={editTask}
        onUpdate={updateTask}
      />

      <Footer />
    </section>
  );
}