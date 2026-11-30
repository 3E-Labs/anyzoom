import { Banner } from "../components/Banner";
import { CameraPicker } from "../components/CameraPicker";
import { HotkeyList } from "../components/HotkeyList";
import { Preview } from "../components/Preview";
import { TopBar } from "../components/TopBar";
import { ZoomControl } from "../components/ZoomControl";
import type { AppState, Camera, HotkeyAction, Output, Preview as PreviewData, View } from "../lib/api";
import { OUTPUT_CHOICES, setupProblem, startProblem } from "../lib/plain";

export type Actions = {
  onView: (view: View) => void;
  onReset: () => void;
  onCamera: (id: string | null) => void;
  onRefreshCameras: () => void;
  onOutput: (output: Output) => void;
  onHotkey: (action: HotkeyAction, accelerator: string) => void;
  onStartWithWindows: (on: boolean) => void;
  onOpenSetup: () => void;
};

type Props = Actions & {
  state: AppState;
  cameras: Camera[];
  preview: PreviewData | null;
  view: View;
  startError: string | null;
};

const OUTPUTS: Output[] = ["720p", "1080p"];

/** The everyday window: the picture, the zoom, and the few settings that matter. */
export function Home({ state, cameras, preview, view, startError, onView, onReset, onCamera, onRefreshCameras, onOutput, onHotkey, onStartWithWindows, onOpenSetup }: Props) {
  const { settings, status, hotkey_errors: hotkeyErrors, version } = state;
  const zoomed = view.zoom > 1.001;
  return (
    <div className="app">
      <TopBar status={status} />
      <div className="home">
        <section className="stage" aria-label="Your picture">
          {status.vcam_error && <Banner problem={setupProblem(status.vcam_error)} />}
          <Preview preview={preview} status={status} view={view} onView={onView} />
          <p className="caption">
            {zoomed
              ? "Drag the blue box, or scroll on the picture, to choose what your call sees."
              : "Use the slider or the + button to zoom in on yourself."}
          </p>
          <ZoomControl view={view} onView={onView} onReset={onReset} />
        </section>

        <aside className="side" aria-label="Settings">
          <section className="card">
            <h2>Your camera</h2>
            <CameraPicker cameras={cameras} selected={settings.camera_id} onRefresh={onRefreshCameras} onSelect={onCamera} />
            <p className="hint">The light turns on only while the picture is shown or a call uses it.</p>
          </section>

          <section className="card">
            <h2>Picture size for calls</h2>
            <div className="choices" role="group" aria-label="Picture size for calls">
              {OUTPUTS.map((o) => (
                <button key={o} type="button" className="choice" aria-pressed={settings.output === o} onClick={() => onOutput(o)}>
                  <strong>{OUTPUT_CHOICES[o].name}</strong>
                  <span>{OUTPUT_CHOICES[o].detail}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="card">
            <h2>Keyboard shortcuts</h2>
            <HotkeyList hotkeys={settings.hotkeys} errors={hotkeyErrors} onChange={onHotkey} />
            <p className="hint">They work while any app is in front. Click a shortcut to change it.</p>
          </section>

          <section className="card">
            <label className="switch">
              <span className="switch-text">
                Open anyzoom when Windows starts
                <span className="hint" style={{ display: "block", margin: "4px 0 0" }}>
                  It starts next to the clock, so anyzoom Camera is ready before your call.
                </span>
              </span>
              <input type="checkbox" checked={settings.start_with_windows} onChange={(e) => onStartWithWindows(e.target.checked)} />
            </label>
            {startError && (
              <p className="error">
                <strong>{startProblem(startError).title}.</strong> {startProblem(startError).body}
              </p>
            )}
          </section>
        </aside>
      </div>
      <footer className="footer">
        <span>anyzoom {version}</span>
        <button type="button" className="text-btn" onClick={onOpenSetup}>
          Show the setup steps again
        </button>
      </footer>
    </div>
  );
}
