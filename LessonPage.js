import { useParams } from "react-router-dom";
import { markLessonDone } from "../services/progressService";

export default function LessonPage() {
  const { courseId, lessonId } = useParams();

  return (
    <div style={{ padding: 30 }}>
      <h2 className="glow-text">Lesson {lessonId}</h2>
      <p>Lesson content here</p>
      <button onClick={() => markLessonDone(courseId, Number(lessonId))}>
        Mark as Completed
      </button>
    </div>
  );
}

