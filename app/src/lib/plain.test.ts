import { describe, expect, it } from "vitest";
import { cameraProblem, keyParts, setupProblem, shortcutProblem, statusSummary, startProblem } from "./plain";
import type { Status } from "./api";

const idle: Status = {
  camera_open: true,
  camera_error: null,
  consumer_active: false,
  src_size: [1920, 1080],
  fps: 30,
  view: { zoom: 1, pan_x: 0, pan_y: 0 },
  vcam_error: null,
};

describe("cameraProblem", () => {
  it("says a busy camera is held by another app, with the next step", () => {
    const p = cameraProblem("camera in use by another program");
    expect(p.title).toBe("Your camera is busy");
    expect(p.body).toMatch(/Close that app/);
    expect(p.detail).toBe("camera in use by another program");
  });
  it("says when no camera is found", () => {
    expect(cameraProblem("device not found").title).toBe("No camera found");
  });
  it("says when the camera stopped", () => {
    expect(cameraProblem("camera disconnected").title).toBe("The camera stopped");
  });
  it("falls back to a plain headline with the raw text kept in the details", () => {
    const p = cameraProblem("frame source reported E_FAIL");
    expect(p.title).toBe("The camera is not working");
    expect(p.detail).toBe("frame source reported E_FAIL");
  });
});

describe("setupProblem", () => {
  it("explains the missing install step in plain words for a class that is not registered", () => {
    const p = setupProblem("HRESULT 0x80040154: class not registered");
    expect(p.title).toBe("Call apps can't see anyzoom Camera yet");
    expect(p.body).toMatch(/double-click install/);
    expect(p.body).not.toMatch(/regsvr|COM|CLSID/);
  });
  it("gives a general message for any other virtual camera fault", () => {
    expect(setupProblem("frame bus closed").title).toBe("anyzoom Camera stopped working");
  });
});

describe("shortcutProblem", () => {
  it("names the cause of each shortcut error in one plain line", () => {
    expect(shortcutProblem("already in use by another program")).toMatch(/Another program is using these keys/);
    expect(shortcutProblem('same keys as "zoom in"')).toMatch(/Another shortcut already uses these keys/);
    expect(shortcutProblem('"F99" is not a key combination anyzoom understands')).toMatch(/can't use these keys/);
    expect(shortcutProblem("something else")).toMatch(/can't be used/);
  });
});

describe("startProblem", () => {
  it("keeps the raw Windows error for the details line", () => {
    const p = startProblem("access denied");
    expect(p.title).toBe("Windows did not change this setting");
    expect(p.detail).toBe("access denied");
  });
});

describe("keyParts", () => {
  it("splits a shortcut into one cap per key", () => {
    expect(keyParts("Ctrl+Alt+=")).toEqual(["Ctrl", "Alt", "="]);
    expect(keyParts("Ctrl+Alt+Left")).toEqual(["Ctrl", "Alt", "Left"]);
    expect(keyParts("F9")).toEqual(["F9"]);
  });
  it("gives no caps for an unset shortcut", () => {
    expect(keyParts("")).toEqual([]);
  });
});

describe("statusSummary", () => {
  it("is ready for calls when nothing is wrong", () => {
    expect(statusSummary(idle)).toEqual({ tone: "ready", label: "Ready for calls" });
  });
  it("says a call app is using the camera", () => {
    expect(statusSummary({ ...idle, consumer_active: true })).toEqual({ tone: "live", label: "In use right now" });
  });
  it("warns about setup before anything else", () => {
    expect(statusSummary({ ...idle, vcam_error: "x", camera_error: "y" })).toEqual({ tone: "warn", label: "Setup not finished" });
  });
  it("warns when the camera is not working", () => {
    expect(statusSummary({ ...idle, camera_error: "device not found" })).toEqual({ tone: "warn", label: "Camera not working" });
  });
});
