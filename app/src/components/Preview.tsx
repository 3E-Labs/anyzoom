import { useRef, useState } from "react";
import { cropToPercent, dragToPan, wheelToZoom, type Preview as PreviewData, type Status, type View } from "../lib/api";
import { cameraProblem, type Problem } from "../lib/plain";

type Props = {
  preview: PreviewData | null;
  status: Status;
  view: View;
  onView: (view: View) => void;
};

/** The whole camera picture, with a blue box around the part your call receives. */
export function Preview({ preview, status, view, onView }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; view: View } | null>(null);
  const [dragging, setDragging] = useState(false);

  const src = preview?.src ?? status.src_size ?? [16, 9];
  const ratio = src[0] > 0 && src[1] > 0 ? src[0] / src[1] : 16 / 9;

  const notice: Problem | null = status.camera_error
    ? cameraProblem(status.camera_error)
    : !preview
      ? { title: "Starting your camera", body: "The picture appears here in a moment." }
      : null;

  const crop = preview ? cropToPercent(preview.crop, preview.src) : null;
  const zoomed = view.zoom > 1.001;

  return (
    <div className="picture">
      <div
        ref={box}
        className={`frame${preview ? "" : " empty"}`}
        style={{ aspectRatio: `${ratio}`, width: `min(100cqw, ${ratio.toFixed(4)} * 100cqh)` }}
        onWheel={(e) => onView({ ...view, zoom: wheelToZoom(view.zoom, e.deltaY) })}
      >
        {preview && <img src={`data:image/jpeg;base64,${preview.jpeg_base64}`} alt="Live picture from your camera" draggable={false} />}
        {crop && !notice && (
          <div
            className={`crop${dragging ? " dragging" : ""}${zoomed ? "" : " fixed"}`}
            style={{ left: `${crop.left}%`, top: `${crop.top}%`, width: `${crop.width}%`, height: `${crop.height}%` }}
            onPointerDown={(e) => {
              if (!zoomed) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              drag.current = { x: e.clientX, y: e.clientY, view };
              setDragging(true);
            }}
            onPointerMove={(e) => {
              const start = drag.current;
              const size = box.current?.getBoundingClientRect();
              if (!start || !size || size.width === 0) return;
              onView(dragToPan(start.view, (e.clientX - start.x) / size.width, (e.clientY - start.y) / size.height));
            }}
            onPointerUp={() => {
              drag.current = null;
              setDragging(false);
            }}
            onPointerCancel={() => {
              drag.current = null;
              setDragging(false);
            }}
            onDoubleClick={() => onView({ zoom: 1, pan_x: 0, pan_y: 0 })}
          >
            {zoomed && <span className="crop-tag">Your call sees this part</span>}
          </div>
        )}
      </div>
      {notice && (
        <div className="notice">
          <div className={`notice-card${status.camera_error ? "" : " calm"}`}>
            <div className="accent" />
            <h2>{notice.title}</h2>
            <p>{notice.body}</p>
            {notice.detail && (
              <details className="details">
                <summary>What the error says</summary>
                <code>{notice.detail}</code>
              </details>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
