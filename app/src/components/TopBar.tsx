import iconUrl from "../../src-tauri/icons/icon.png";
import type { Status } from "../lib/api";
import { statusSummary } from "../lib/plain";

/** The app's name, and one word on whether call apps can use the camera right now. */
export function TopBar({ status }: { status: Status }) {
  const { tone, label } = statusSummary(status);
  return (
    <header className="topbar">
      <div className="brand">
        <img src={iconUrl} alt="" width={34} height={34} />
        <div>
          <div className="brand-name">anyzoom</div>
          <div className="brand-sub">Zoom in on your webcam for calls</div>
        </div>
      </div>
      <span className={`pill ${tone === "ready" ? "" : tone}`.trim()} role="status">
        <span className="dot" aria-hidden="true" />
        {label}
      </span>
    </header>
  );
}
