import Task from "./Task";

export default function TaskList({
  tasks,
  onDelete,
  onToggle,
  onEdit,
  onUpdate,
}) {
  return (
    <section className="main">
      <ul className="todo-list">
        {tasks.map((task) => (
          <Task
            key={task.id}
            task={task}
            onDelete={onDelete}
            onToggle={onToggle}
            onEdit={onEdit}
            onUpdate={onUpdate}
          />
        ))}
      </ul>
    </section>
  );
}