import PropTypes from "prop-types";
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

Footer.defaultProps = {
  filter: "all",
  setFilter: () => {},
  clearCompleted: () => {},
  activeTasksCount: 0,
};

Footer.propTypes = {
  filter: PropTypes.string,
  setFilter: PropTypes.func,
  clearCompleted: PropTypes.func,
  activeTasksCount: PropTypes.number,
};