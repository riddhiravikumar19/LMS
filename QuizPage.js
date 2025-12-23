import { useParams } from "react-router-dom";
import { quiz } from "../services/quizService";
import { useState } from "react";

export default function QuizPage() {
  const { id } = useParams();
  const questions = quiz[id];
  const [score, setScore] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const saveScore = (courseId, score) => {
    localStorage.setItem(
      `quiz_${courseId}`,
      JSON.stringify({ score, date: new Date().toLocaleString() })
    );
  };

  const handleSubmit = () => {
    saveScore(id, score);
    setSubmitted(true);
  };

  return (
    <div style={{ padding: 30 }}>
      <h1 className="glow-text">Quiz</h1>

      {!submitted ? (
        <>
          {questions.map((q, i) => (
            <div key={i} className="card">
              <p>{q.q}</p>
              {q.o.map(o => (
                <button key={o} onClick={() => o === q.a && setScore(s => s + 1)}>
                  {o}
                </button>
              ))}
            </div>
          ))}
          <button onClick={handleSubmit}>Submit Quiz</button>
        </>
      ) : (
        <div className="card">Score: {score}</div>
      )}
    </div>
  );
}

