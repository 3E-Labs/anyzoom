import type { Problem } from "../lib/plain";

/** A calm message above the picture, for something that needs one step from the person. */
export function Banner({ problem }: { problem: Problem }) {
  return (
    <div className="banner" role="status">
      <span className="signal-dot" aria-hidden="true" />
      <div>
        <strong>{problem.title}</strong>
        <p>{problem.body}</p>
        {problem.detail && (
          <details className="details">
            <summary>What the error says</summary>
            <code>{problem.detail}</code>
          </details>
        )}
      </div>
    </div>
  );
}
