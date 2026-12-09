import type { Activity } from "../types";
import { formatDate } from "../lib/format";

// Expands in place on the Activity Archive; there is no separate detail page.
export function ActivityCard({ activity: a }: { activity: Activity }) {
  return (
    <details className="card activity">
      <summary>
        <span className="activity-meta">
          <span className="tag">{a.category}</span>
          <span className="mono-label">{formatDate(a.date)}</span>
          {a.demo && <span className="tag tag-demo">Sample</span>}
        </span>
        <h3>{a.title}</h3>
      </summary>
      <div className="activity-body">
        <p>{a.recap}</p>
        {a.speakers.length > 0 && (
          <ul className="speakers">
            {a.speakers.map((s) => (
              <li key={s.name}>
                <b>{s.name}</b> · {s.credentials}
              </li>
            ))}
          </ul>
        )}
        {a.photos.length > 0 ? (
          <div className="strip">
            {a.photos.map((src) => (
              <img key={src} src={src} alt={a.title} />
            ))}
          </div>
        ) : (
          <p className="muted">Photos coming soon.</p>
        )}
        {a.youtubeId && (
          <a className="btn btn-ghost" href={`https://www.youtube.com/watch?v=${a.youtubeId}`} target="_blank" rel="noreferrer">
            Watch recording
          </a>
        )}
        {a.materials?.map((m) => (
          <a key={m.href} className="btn btn-ghost" href={m.href} target="_blank" rel="noreferrer">
            {m.label}
          </a>
        ))}
      </div>
    </details>
  );
}
