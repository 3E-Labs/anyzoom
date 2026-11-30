import { listen } from "@tauri-apps/api/event";
import { useCallback, useEffect, useRef, useState } from "react";
import { Home } from "./screens/Home";
import { Setup } from "./screens/Setup";
import { api, type AppState, type Camera, type HotkeyAction, type Output, type Preview as PreviewData, type View } from "./lib/api";

const HOME: View = { zoom: 1, pan_x: 0, pan_y: 0 };

export default function App() {
  const [state, setState] = useState<AppState | null>(null);
  const [cameras, setCameras] = useState<Camera[]>([]);
  const [preview, setPreview] = useState<PreviewData | null>(null);
  const [view, setView] = useState<View>(HOME);
  // null until the saved settings are known; then true while the guided steps are open
  const [setupOpen, setSetupOpen] = useState<boolean | null>(null);
  const [startError, setStartError] = useState<string | null>(null);
  // while the user is moving the slider or frame, their hand wins over polled state
  const touchedAt = useRef(0);

  const refreshState = useCallback(async () => {
    const next = await api.getState();
    setState(next);
    if (Date.now() - touchedAt.current > 600) setView(next.status.view);
  }, []);
  const refreshCameras = useCallback(() => {
    api.listCameras().then(setCameras, () => setCameras([]));
  }, []);

  useEffect(() => {
    refreshState();
    refreshCameras();
    const stateTimer = setInterval(refreshState, 400);
    const cameraTimer = setInterval(refreshCameras, 5000);
    const unlisten = listen("view-changed", () => {
      touchedAt.current = 0;
      refreshState();
    });
    return () => {
      clearInterval(stateTimer);
      clearInterval(cameraTimer);
      unlisten.then((off) => off());
    };
  }, [refreshState, refreshCameras]);

  // The first time settings are known, open the guided steps if they were never finished.
  useEffect(() => {
    if (state && setupOpen === null) setSetupOpen(!state.settings.first_run_done);
  }, [state, setupOpen]);

  // Whether the camera runs for the preview is decided by the app itself from
  // the real window state (shown, hidden, minimised), not by this page.
  useEffect(() => {
    let alive = true;
    let timer: ReturnType<typeof setTimeout>;
    const tick = async () => {
      if (!document.hidden) {
        try {
          setPreview(await api.getPreview());
        } catch {
          /* the next tick tries again */
        }
      }
      if (alive) timer = setTimeout(tick, 66);
    };
    tick();
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, []);

  const changeView = useCallback((next: View) => {
    touchedAt.current = Date.now();
    setView(next);
    api.setView(next);
  }, []);
  const resetView = useCallback(() => changeView(HOME), [changeView]);

  const changeHotkey = useCallback(
    (action: HotkeyAction, accelerator: string) => {
      api.setHotkey(action, accelerator).then(refreshState, refreshState);
    },
    [refreshState],
  );

  const changeCamera = useCallback((id: string | null) => {
    api.setCamera(id).then(refreshState, refreshState);
  }, [refreshState]);

  const changeOutput = useCallback((output: Output) => {
    api.setOutput(output).then(refreshState, refreshState);
  }, [refreshState]);

  const changeStartWithWindows = useCallback(
    (on: boolean) => {
      api
        .setStartWithWindows(on)
        .then(() => setStartError(null), (err) => setStartError(String(err)))
        .then(refreshState);
    },
    [refreshState],
  );

  const finishSetup = useCallback(() => {
    setSetupOpen(false);
    api.setFirstRunDone(true).then(refreshState, refreshState);
  }, [refreshState]);

  if (!state || setupOpen === null) return null;

  if (setupOpen) {
    return (
      <Setup
        state={state}
        cameras={cameras}
        preview={preview}
        view={view}
        onView={changeView}
        onReset={resetView}
        onCamera={changeCamera}
        onRefreshCameras={refreshCameras}
        onDone={finishSetup}
      />
    );
  }

  return (
    <Home
      state={state}
      cameras={cameras}
      preview={preview}
      view={view}
      startError={startError}
      onView={changeView}
      onReset={resetView}
      onCamera={changeCamera}
      onRefreshCameras={refreshCameras}
      onOutput={changeOutput}
      onHotkey={changeHotkey}
      onStartWithWindows={changeStartWithWindows}
      onOpenSetup={() => setSetupOpen(true)}
    />
  );
}
