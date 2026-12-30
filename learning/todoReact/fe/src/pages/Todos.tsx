import { useState } from "react";
import { useNavigate } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/store/authStore";
import { useTodos } from "@/hooks/useTodos";

export default function Todos() {
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const { todosQuery, addTodo, updateTodo, deleteTodo } = useTodos();
  const logout = useAuthStore((s) => s.logout);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const handleAdd = () => {
    if (!title.trim()) return;
    addTodo.mutate(title.trim(), { onSuccess: () => setTitle("") });
  };

  const handleSave = () => {
    if (!editId || !editTitle.trim()) return;
    updateTodo.mutate(
      { id: editId, title: editTitle.trim() },
      { onSuccess: () => setEditId(null) },
    );
  };

  const handleLogout = () => {
    logout();
    queryClient.clear(); // don't show these to the next user
    navigate("/signin");
  };

  if (todosQuery.isPending) return <p>Loading...</p>;
  if (todosQuery.isError) return <p>Could not load todos</p>;

  return (
    <div>
      <button onClick={handleLogout}>Logout</button>

      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={handleAdd} disabled={addTodo.isPending}>
        Add
      </button>

      <ul>
        {todosQuery.data.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() =>
                updateTodo.mutate({ id: todo.id, done: !todo.done })
              }
            />
            {editId === todo.id ? (
              <>
                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <button onClick={handleSave}>Save</button>
                <button onClick={() => setEditId(null)}>Cancel</button>
              </>
            ) : (
              <>
                {todo.title}
                <button
                  onClick={() => {
                    setEditId(todo.id);
                    setEditTitle(todo.title);
                  }}
                >
                  Edit
                </button>
                <button onClick={() => deleteTodo.mutate(todo.id)}>
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
