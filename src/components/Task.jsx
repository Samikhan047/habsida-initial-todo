import { useState } from "react";

export default function Task({
  task,
  onDelete,
  onToggle,
  onEdit,
  onUpdate,
}) {
  const [editText, setEditText] = useState(task.description);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!editText.trim()) return;

    onUpdate(task.id, editText);
  };

  return (
    <li
      className={`
        ${task.done ? "completed" : ""}
        ${task.editing ? "editing" : ""}
      `}
    >
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
        />

        <label>
          <span className="description">
            {task.description}
          </span>

          <span className="created">
            created just now
          </span>
        </label>

        <button
          className="icon icon-edit"
          onClick={() => onEdit(task.id)}
        ></button>

        <button
          className="icon icon-destroy"
          onClick={() => onDelete(task.id)}
        ></button>
      </div>

      {task.editing && (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="edit"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            autoFocus
          />
        </form>
      )}
    </li>
  );
}