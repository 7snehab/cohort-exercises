import { useAuthStore } from "@/store/authStore.ts";
import { signin } from "../api/api.ts";
import { useState } from "react";
import type { SubmitEvent } from "react";
import { useNavigate } from "react-router";

export function Signin() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const token = await signin({ email, password });
    login(token);
    navigate("/todos");
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        required
        placeholder="email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        required
        placeholder="password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">signin</button>
    </form>
  );
}
