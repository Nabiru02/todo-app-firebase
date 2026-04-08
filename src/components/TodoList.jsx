export default function TodoList({ todos, onDelete, onToggle }) {
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo.id} className="todo-item">
          <span
            onClick={() => onToggle(todo)}
            className={todo.done ? "done" : ""}
          >
            {todo.text}
          </span>

          <button onClick={() => onDelete(todo.id)}>
            ❌
          </button>
        </li>
      ))}
    </ul>
  );
}