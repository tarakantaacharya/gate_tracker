import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.get("/tasks", async (req, res) => {
  const tasks = await prisma.task.findMany({ orderBy: { id: 'asc' } });
  res.json(tasks);
});

app.post("/tasks/complete", async (req, res) => {
  const { id, completed } = req.body;
  const task = await prisma.task.update({ where: { id }, data: { completed } });
  res.json(task);
});

app.post("/tasks/note", async (req, res) => {
  const { id, note } = req.body;
  const task = await prisma.task.update({ where: { id }, data: { note } });
  res.json(task);
});

app.post("/tasks/bulk", async (req, res) => {
  const tasks = req.body;
  const result = await prisma.task.createMany({ data: tasks });
  res.json(result);
});

app.listen(5000, () => console.log("✅ Server running on port 5000"));
