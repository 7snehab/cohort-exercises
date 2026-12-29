import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuthStore } from "../store/authStore";
import { useTodoStore } from "../store/todoStore";

export function Todo() {
  const [title, setTitle] = useState("");
  const { todos, loading, error, fetchTodos, addTodo, updateTodo, deleteTodo } =
    useTodoStore();
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const handleAdd = async () => {
    if (!title.trim()) return;
    await addTodo(title.trim());
    setTitle("");
  };

  const handleLogout = () => {
    logout();
    useTodoStore.setState({ todos: [] }); // don't show these to the next user
    navigate("/signin");
  };

  return (
    <div>
      <button onClick={handleLogout}>Logout</button>

      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={handleAdd}>Add</button>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => updateTodo(todo.id, { done: !todo.done })}
            />
            {todo.title}
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
