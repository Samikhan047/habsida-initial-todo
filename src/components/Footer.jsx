import TasksFilter from "./TaskFilter";

export default function Footer({
  filter,
  setFilter,
  clearCompleted,
  activeTasksCount,
}) {
  return (
    <footer className="footer">
      <span className="todo-count">
        {activeTasksCount} items left
      </span>

      <TasksFilter
        filter={filter}
        setFilter={setFilter}
      />

      <button
        className="clear-completed"
        onClick={clearCompleted}
      >
        Clear completed
      </button>
    </footer>
  );
}