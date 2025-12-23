import { courses } from "../services/courseService";
import { getProgress } from "../services/progressService";

export default function Dashboard() {
  return (
    <div style={{ padding: 30 }}>
      <h1 className="glow-text">Dashboard</h1>
      {courses.map(c => (
        <div key={c.id} className="card">
          {c.title} – {getProgress(c)}%
        </div>
      ))}
    </div>
  );
}

