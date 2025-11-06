import { useEffect, useState } from "react";
import { getTasks, updateTask } from "../api";

export default function Tracker() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    getTasks().then(res => setTasks(res.data));
  }, []);

  const toggleDone = async (id, completed) => {
    await updateTask(id, !completed);
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !completed } : t));
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>🎯 GATE Phase 1 Tracker</h1>
      {tasks.map(t => (
        <div key={t.id} style={{ border: '1px solid #ccc', padding: '10px', margin: '8px 0',
                                 backgroundColor: t.completed ? '#c8f7c5' : '#fff' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <h3>{t.date} — {t.subject}</h3>
              <p>{t.task}</p>
            </div>
            <button onClick={() => toggleDone(t.id, t.completed)}>
              {t.completed ? '✅ Done' : 'Mark Done'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
