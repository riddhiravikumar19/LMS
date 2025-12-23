import { useParams, Link } from "react-router-dom";
import { courses } from "../services/courseService";

export default function CourseDetails() {
  const { id } = useParams();
  const course = courses.find(c => c.id === +id);

  return (
    <div style={{ padding: 30 }}>
      <h1 className="glow-text">{course.title}</h1>
      {course.lessons.map(l => (
        <div key={l.id} className="card">
          {l.title}
          <Link to={`/lesson/${course.id}/${l.id}`}>
            <button>Open</button>
          </Link>
        </div>
      ))}
      <Link to={`/quiz/${course.id}`}>
        <button>Take Quiz</button>
      </Link>
    </div>
  );
}
