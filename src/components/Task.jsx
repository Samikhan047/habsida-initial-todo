export default function Task({ task }) {
  return (
    <li className={task.done ? "completed" : ""}>
      <div className="view">
        <input className="toggle" type="checkbox" checked={task.done} readOnly />

        <label>
          <span className="description">{task.description}</span>
          <span className="created">created just now</span>
        </label>

        <button className="icon icon-edit"></button>
        <button className="icon icon-destroy"></button>
      </div>
    </li>
  );
}