function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span className={todo.completed ? "text done" : "text"}>
        {todo.text}
      </span>
      <button className="btn-delete" onClick={() => onDelete(todo.id)}>
        Hapus
      </button>
    </li>
  );
}

export default TodoItem;