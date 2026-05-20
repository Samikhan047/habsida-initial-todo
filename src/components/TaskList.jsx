import PropTypes from "prop-types";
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

TaskList.defaultProps = {
  tasks: [],
  onDelete: () => {},
  onToggle: () => {},
  onEdit: () => {},
  onUpdate: () => {},
};

TaskList.propTypes = {
  tasks: PropTypes.arrayOf(PropTypes.object),

  onDelete: PropTypes.func,
  onToggle: PropTypes.func,
  onEdit: PropTypes.func,
  onUpdate: PropTypes.func,
};