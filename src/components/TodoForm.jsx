import { useState } from "react";

function TodoForm({ onAdd }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text.trim() === "") {
      setError("Tugas tidak boleh kosong!");
      return;
    }

    onAdd(text.trim());
    setText("");   // kosongkan input
    setError("");  // hapus pesan error
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <input
          type="text"
          placeholder="Tulis tugas baru..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Tambah</button>
      </div>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

export default TodoForm;