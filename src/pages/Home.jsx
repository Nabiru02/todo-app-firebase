import { useEffect, useState } from "react";
import TodoList from "../components/TodoList";
import {
  addTodo,
  subscribeTodos,
  deleteTodo,
  toggleTodo,
} from "../services/todoService";

import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function Home({ user }) {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  // REAL-TIME
  useEffect(() => {
    if (!user) return;

    const unsub = subscribeTodos(user.uid, setTodos);
    return unsub;
  }, [user]);

  const handleAdd = async () => {
    if (!text) return;

    await addTodo(user.uid, text);
    setText("");
  };

  const handleDelete = async (id) => {
    await deleteTodo(user.uid, id);
  };

  const handleToggle = async (todo) => {
    await toggleTodo(user.uid, todo);
  };

  return (
  <div className="container">
    <div className="card">
      <h1>📝 Todo App</h1>

      <p className="email">{user.email}</p>

      <button className="logout" onClick={() => signOut(auth)}>
        Logout
      </button>

      <div className="input-group">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tambah todo..."
        />
        <button onClick={handleAdd}>Tambah</button>
      </div>

      <TodoList
        todos={todos}
        onDelete={handleDelete}
        onToggle={handleToggle}
      />
    </div>
  </div>
);
}