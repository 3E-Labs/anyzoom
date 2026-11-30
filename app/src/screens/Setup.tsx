import { useState } from "react";
import iconUrl from "../../src-tauri/icons/icon.png";
import { Banner } from "../components/Banner";
import { CameraPicker } from "../components/CameraPicker";
import { Preview } from "../components/Preview";
import { ZoomControl } from "../components/ZoomControl";
import type { AppState, Camera, Preview as PreviewData, View } from "../lib/api";
import { setupProblem } from "../lib/plain";

const STEPS = ["Pick your camera", "Frame yourself", "Use it in a call app"];

type Props = {
  state: AppState;
  cameras: Camera[];
  preview: PreviewData | null;
  view: View;
  onView: (view: View) => void;
  onReset: () => void;
  onCamera: (id: string | null) => void;
  onRefreshCameras: () => void;
  /** Called when the person finishes or skips the steps. */
  onDone: () => void;
};

/** The guided first run: three short steps, each with one thing to do. */
export function Setup({ state, cameras, preview, view, onView, onReset, onCamera, onRefreshCameras, onDone }: Props) {
  const [step, setStep] = useState(0);
  const { settings, status } = state;
  const last = step === STEPS.length - 1;

  return (
    <div className="setup">
      <header className="topbar">
        <div className="brand">
          <img src={iconUrl} alt="" width={34} height={34} />
          <div>
            <div className="brand-name">anyzoom</div>
            <div className="brand-sub">Setup takes about two minutes</div>
          </div>
        </div>
        <button type="button" className="text-btn" onClick={onDone}>
          Skip setup
        </button>
      </header>

      <ol className="steps" aria-label="Setup steps">
        {STEPS.map((label, i) => {
          const cls = i < step ? "done" : i === step ? "current" : "";
          return (
            <li key={label} className={cls} aria-current={i === step ? "step" : undefined}>
              <span className="num" aria-hidden="true">
                {i + 1}
              </span>
              <span>{label}</span>
            </li>
          );
        })}
      </ol>

      <div className="setup-body">
        {step === 0 && (
          <>
            <h1>Pick your camera</h1>
            <p className="lead">Choose the webcam you use for calls. The picture below should be the one you want to show.</p>
            <div className="setup-picker">
              <span className="field-label">Camera</span>
              <CameraPicker cameras={cameras} selected={settings.camera_id} onRefresh={onRefreshCameras} onSelect={onCamera} />
            </div>
            <div className="setup-picture">
              <Preview preview={preview} status={status} view={view} onView={onView} />
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <h1>Frame yourself</h1>
            <p className="lead">
              Zoom in, then move the blue box until you are framed the way you want. Only the part inside the box goes to your call.
            </p>
            <div className="setup-picture">
              <Preview preview={preview} status={status} view={view} onView={onView} />
            </div>
            <div className="setup-controls">
              <ZoomControl view={view} onView={onView} onReset={onReset} />
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h1>Use it in a call app</h1>
            <p className="lead">anyzoom works with any call app. Do these three things once in each app you use.</p>
            {status.vcam_error && <Banner problem={setupProblem(status.vcam_error)} />}
            <ol className="howto">
              <li>
                <span className="num">1</span>
                <span>Open your call app, such as Zoom, Google Meet, Microsoft Teams, Discord or OBS.</span>
              </li>
              <li>
                <span className="num">2</span>
                <span>Open its video or camera settings.</span>
              </li>
              <li>
                <span className="num">3</span>
                <span>
                  Choose <span className="mark">anyzoom Camera</span> from the list of cameras.
                </span>
              </li>
            </ol>
            <div className="note">
              <span className="icon" aria-hidden="true">
                i
              </span>
              <span>
                Keep anyzoom open during calls. Closing its window keeps it running next to the clock, so anyzoom Camera stays
                available.
              </span>
            </div>
          </>
        )}
      </div>

      <footer className="setup-foot">
        {step > 0 ? (
          <button type="button" className="btn" onClick={() => setStep(step - 1)}>
            Back
          </button>
        ) : (
          <span />
        )}
        <div className="right">
          <span className="hint" style={{ margin: 0 }}>
            Step {step + 1} of {STEPS.length}
          </span>
          {last ? (
            <button type="button" className="btn primary" onClick={onDone}>
              Finish
            </button>
          ) : (
            <button type="button" className="btn primary" onClick={() => setStep(step + 1)}>
              Next
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
