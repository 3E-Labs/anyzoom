import { useEffect, useState } from "react";
import { ACTION_LABELS, eventToAccelerator, HOTKEY_ACTIONS, type HotkeyAction } from "../lib/api";
import { keyParts, shortcutProblem } from "../lib/plain";

type Props = {
  hotkeys: Record<HotkeyAction, string>;
  errors: Partial<Record<HotkeyAction, string>>;
  onChange: (action: HotkeyAction, accelerator: string) => void;
};

/** Click a shortcut, then press the new keys. Esc cancels, Backspace clears. */
export function HotkeyList({ hotkeys, errors, onChange }: Props) {
  const [listening, setListening] = useState<HotkeyAction | null>(null);

  useEffect(() => {
    if (!listening) return;
    const onKey = (e: KeyboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.code === "Escape") return setListening(null);
      if (e.code === "Backspace" || e.code === "Delete") {
        onChange(listening, "");
        return setListening(null);
      }
      const accelerator = eventToAccelerator(e);
      if (accelerator) {
        onChange(listening, accelerator);
        setListening(null);
      }
    };
    const stop = () => setListening(null);
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("blur", stop);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("blur", stop);
    };
  }, [listening, onChange]);

  return (
    <>
      <ul className="shortcuts">
        {HOTKEY_ACTIONS.map((action) => {
          const error = errors[action];
          const active = listening === action;
          const parts = keyParts(hotkeys[action]);
          return (
            <li key={action}>
              <div className="shortcut">
                <span>{ACTION_LABELS[action]}</span>
                <button
                  type="button"
                  className={`keys-btn${active ? " listening" : ""}${error ? " broken" : ""}`}
                  aria-label={`Change the keys for ${ACTION_LABELS[action]}`}
                  onClick={() => setListening(active ? null : action)}
                >
                  {active ? (
                    "Press the new keys"
                  ) : parts.length ? (
                    parts.map((p, i) => <kbd key={`${p}-${i}`}>{p}</kbd>)
                  ) : (
                    <span className="keys-none">Not set</span>
                  )}
                </button>
              </div>
              {error && !active && <p className="shortcut-problem">{shortcutProblem(error)}</p>}
            </li>
          );
        })}
      </ul>
      {listening && <p className="hint">Press the keys you want. Esc cancels. Backspace clears this shortcut.</p>}
    </>
  );
}
