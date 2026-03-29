import express from "express";
import tarefaRoutes from "../routes/tarefaRoutes";

const app = express();
app.use(express.json());
app.use("/tasks", tarefaRoutes);

export { app };