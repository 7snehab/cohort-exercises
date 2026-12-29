import express from "express";
import cors from "cors";
import { me, signin, signup } from "./auth";
import { addTodos, deleteTodos, getTodos, updateTodos } from "./todo";
import { authMiddleware } from "./authMiddleware";

const app = express();

app.use(express.json());
app.use(cors());

app.post("/signup", signup);
app.post("/signin", signin);
app.get("/me", authMiddleware, me);
app.get("/todos", authMiddleware, getTodos);
app.post("/addTodos", authMiddleware, addTodos);
app.put("/todos/:id", authMiddleware, updateTodos);
app.delete("/deleteTodos/:id", authMiddleware, deleteTodos);

app.listen(3001);
