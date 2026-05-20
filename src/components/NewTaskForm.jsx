import { useState } from "react";
import PropTypes from "prop-types";

export default function NewTaskForm({
  onAdd,
}) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    onAdd(text);

    setText("");
  };

  return (
    <header className="header">
      <h1>todos</h1>

      <form onSubmit={handleSubmit}>
        <input
          className="new-todo"
          placeholder="What needs to be done?"
          value={text}
          onChange={(e) =>
            setText(e.target.value)
          }
          autoFocus
        />
      </form>
    </header>
  );
}

NewTaskForm.defaultProps = {
  onAdd: () => {},
};

NewTaskForm.propTypes = {
  onAdd: PropTypes.func,
};