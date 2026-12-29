import { create } from "zustand";
import { api } from "../api/api";

export interface Todo {
  id: string;
  title: string;
  description: string;
  done: boolean;
}
interface TodoState {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  fetchTodos: () => Promise<void>;
  addTodo: (title: string) => Promise<void>;
  updateTodo: (
    id: string,
    data: Partial<Pick<Todo, "title" | "description" | "done">>,
  ) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
}

export const useTodoStore = create<TodoState>()((set) => ({
  todos: [],
  loading: false,
  error: null,

  fetchTodos: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.get<{ todo: Todo[] }>("/todos");
      set({ todos: res.data.todo });
    } catch {
      set({ error: "could not load todos" });
    } finally {
      set({ loading: false });
    }
  },
  addTodo: async (title) => {
    const res = await api.post<{ todo: Todo }>("/addTodos", {
      title,
      done: false,
    });
    set((s) => ({ todos: [...s.todos, res.data.todo] }));
  },
  updateTodo: async (id, data) => {
    const res = await api.put<{ todo: Todo }>(`/todos/${id}`, data);
    set((s) => ({
      todos: s.todos.map((t) => (t.id === id ? res.data.todo : t)),
    }));
  },
  deleteTodo: async (id) => {
    await api.delete(`/deleteTodos/${id}`);
    set((s) => ({ todos: s.todos.filter((t) => t.id !== id) }));
  },
}));
