import { courses } from "../services/courseService";
import { getProgress } from "../services/progressService";

export default function CertificatePage() {
  return (
    <div style={{ padding: 30 }}>
      <h1 className="glow-text">Certificates</h1>
      {courses.map(c =>
        getProgress(c) === 100 ? (
          <div key={c.id} className="card">
            Certificate of Completion – {c.title}
          </div>
        ) : null
      )}
    </div>
  );
}

