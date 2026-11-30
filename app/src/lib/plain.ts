// Plain words for everything a person sees. Pure functions, unit-tested.
// The app's own error text stays in the "details" line; the headline says
// what happened and what to do next.
import type { Output, Status } from "./api";

export type Problem = { title: string; body: string; detail?: string };

/** A camera the picture cannot come from. `error` is the engine's text. */
export function cameraProblem(error: string): Problem {
  if (error.includes("in use")) {
    return {
      title: "Your camera is busy",
      body: "Another app is using this camera. Close that app. anyzoom keeps checking and shows the picture again by itself.",
      detail: error,
    };
  }
  if (error.includes("not found")) {
    return {
      title: "No camera found",
      body: "Plug in your webcam, or pick another camera on the right. anyzoom keeps checking.",
      detail: error,
    };
  }
  if (error.includes("disconnected")) {
    return {
      title: "The camera stopped",
      body: "The camera stopped sending pictures. Check its cable. anyzoom carries on when it is back.",
      detail: error,
    };
  }
  return {
    title: "The camera is not working",
    body: "Unplug the camera and plug it back in. anyzoom keeps trying.",
    detail: error,
  };
}

/** The virtual camera that call apps see is not ready. */
export function setupProblem(error: string): Problem {
  if (error.includes("80040154")) {
    return {
      title: "Call apps can't see anyzoom Camera yet",
      body: "Setup is not finished. Open the folder you unzipped anyzoom into, double-click install (install.cmd), and click Yes when Windows asks. Then open anyzoom again.",
      detail: error,
    };
  }
  return {
    title: "anyzoom Camera stopped working",
    body: "Close anyzoom and open it again. If this keeps happening, tell 3E Labs what the details say.",
    detail: error,
  };
}

/** Why a keyboard shortcut is not working, in one line. */
export function shortcutProblem(error: string): string {
  if (error.includes("already in use")) return "Another program is using these keys. Pick different keys.";
  if (error.includes("same keys")) return "Another shortcut already uses these keys. Pick different keys.";
  if (error.includes("not a key combination")) return "anyzoom can't use these keys. Try a different combination.";
  return "These keys can't be used. Pick different keys.";
}

/** Why Windows would not change "Start with Windows". */
export function startProblem(error: string): Problem {
  return {
    title: "Windows did not change this setting",
    body: "Try again. If it keeps failing, check that this account is allowed to change its startup apps.",
    detail: error,
  };
}

/** The keys of a shortcut as separate caps: "Ctrl+Alt+=" -> ["Ctrl", "Alt", "="]. */
export function keyParts(accelerator: string): string[] {
  return accelerator ? accelerator.split("+") : [];
}

export type StatusSummary = { tone: "ready" | "live" | "warn"; label: string };

/** The one word the top bar shows about the camera. */
export function statusSummary(status: Status): StatusSummary {
  if (status.vcam_error) return { tone: "warn", label: "Setup not finished" };
  if (status.camera_error) return { tone: "warn", label: "Camera not working" };
  if (status.consumer_active) return { tone: "live", label: "In use right now" };
  return { tone: "ready", label: "Ready for calls" };
}

export const OUTPUT_CHOICES: Record<Output, { name: string; detail: string }> = {
  "720p": { name: "Standard", detail: "720p. Fine for most calls." },
  "1080p": { name: "Sharp", detail: "1080p. More detail." },
};
