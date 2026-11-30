import type { CSSProperties } from "react";
import { formatZoom, ZOOM_MAX, ZOOM_MIN, type View } from "../lib/api";

const STEP = 0.1;
const TICKS = [1, 2, 3, 4].filter((t) => t >= ZOOM_MIN && t <= ZOOM_MAX);

const round2 = (v: number) => Math.round(v * 100) / 100;
const clamp = (v: number) => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, v));

type Props = {
  view: View;
  onView: (view: View) => void;
  onReset: () => void;
};

/** Zoom with a slider, the + and − buttons, or the mouse wheel on the picture. */
export function ZoomControl({ view, onView, onReset }: Props) {
  const percent = ((view.zoom - ZOOM_MIN) / (ZOOM_MAX - ZOOM_MIN)) * 100;
  const at = (zoom: number) => `${((zoom - ZOOM_MIN) / (ZOOM_MAX - ZOOM_MIN)) * 100}%`;
  const nudge = (delta: number) => onView({ ...view, zoom: round2(clamp(view.zoom + delta)) });

  return (
    <div className="zoom">
      <div className="zoom-head">
        <span className="zoom-label" id="zoom-label">
          Zoom
        </span>
        <span className="zoom-value">{formatZoom(view.zoom)}</span>
      </div>
      <div className="zoom-row">
        <button type="button" className="round-btn" aria-label="Zoom out" onClick={() => nudge(-STEP)} disabled={view.zoom <= ZOOM_MIN}>
          −
        </button>
        <div className="zoom-track">
          <input
            type="range"
            aria-labelledby="zoom-label"
            min={ZOOM_MIN}
            max={ZOOM_MAX}
            step={0.01}
            value={view.zoom}
            style={{ "--fill": `${percent}%` } as CSSProperties}
            onChange={(e) => onView({ ...view, zoom: Number(e.target.value) })}
            onDoubleClick={onReset}
          />
          <div className="ticks" aria-hidden="true">
            {TICKS.map((t) => (
              <span key={t} style={{ left: at(t) }}>
                {t}×
              </span>
            ))}
          </div>
        </div>
        <button type="button" className="round-btn" aria-label="Zoom in" onClick={() => nudge(STEP)} disabled={view.zoom >= ZOOM_MAX}>
          +
        </button>
      </div>
      <div className="zoom-foot">
        <button type="button" className="text-btn" onClick={onReset} disabled={view.zoom === ZOOM_MIN && view.pan_x === 0 && view.pan_y === 0}>
          Show whole picture
        </button>
      </div>
    </div>
  );
}
