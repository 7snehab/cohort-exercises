import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/api";
import type { Todo } from "@/store/todoStore";

export function useTodos() {
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["todos"] });

  const todosQuery = useQuery({
    queryKey: ["todos"],
    queryFn: async () => (await api.get<{ todo: Todo[] }>("/todos")).data.todo,
  });
  const addTodo = useMutation({
    mutationFn: (title: string) =>
      api.post("/addTodos", { title, done: false }),
    onSuccess: refresh,
  });
  const updateTodo = useMutation({
    mutationFn: ({ id, ...data }: Partial<Todo> & { id: string }) =>
      api.put(`/todos/${id}`, data),
    onSuccess: refresh,
  });
  const deleteTodo = useMutation({
    mutationFn: (id: string) => api.delete(`/deleteTodos/${id}`),
    onSuccess: refresh,
  });
  return { todosQuery, addTodo, updateTodo, deleteTodo };
}
