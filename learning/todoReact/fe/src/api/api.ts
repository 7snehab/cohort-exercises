import axios from "axios";
import { useAuthStore } from "@/store/authStore";

export const api = axios.create({ baseURL: "http://localhost:3001" });

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = "Bearer " + token;
  return config;
});

export const signup = async (body: {
  username: string;
  email: string;
  password: string;
}) => {
  await api.post("/signup", body);
};

export const signin = async (body: {
  email: string;
  password: string;
}): Promise<string> => {
  const res = await api.post<string>("/signin", body);
  return res.data;
};
