import { courses } from "../services/courseService";
import { Link } from "react-router-dom";

export default function Courses() {
  return (
    <div style={{ padding: 30 }}>
      <h1 className="glow-text">Courses</h1>
      {courses.map(c => (
        <div key={c.id} className="card">
          <h3>{c.title}</h3>
          <Link to={`/courses/${c.id}`}>
            <button>Open</button>
          </Link>
        </div>
      ))}
    </div>
  );
}
