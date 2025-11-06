import axios from "axios";

// Auto-detect backend URL
const baseURL =
  import.meta.env.PROD
    ? "https://gate-tracker-server.onrender.com" // 🔹 Replace with your Render backend URL after first deploy
    : "http://localhost:5000"; // for local testing

const API = axios.create({ baseURL });

// API endpoints
export const getTasks = () => API.get("/tasks");
export const updateTask = (id, completed) =>
  API.post("/tasks/complete", { id, completed });
export const updateNote = (id, note) =>
  API.post("/tasks/note", { id, note });
