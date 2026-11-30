import type { Camera } from "../lib/api";

type Props = {
  cameras: Camera[];
  selected: string | null;
  onSelect: (id: string | null) => void;
  onRefresh: () => void;
};

/** The webcam to take the picture from. Lists the cameras again each time it is opened. */
export function CameraPicker({ cameras, selected, onSelect, onRefresh }: Props) {
  const missing = selected !== null && !cameras.some((c) => c.id === selected);
  const automaticName = cameras.length ? cameras[0].name : null;
  return (
    <>
      <select
        className="select"
        aria-label="Camera"
        value={selected ?? ""}
        onPointerDown={onRefresh}
        onFocus={onRefresh}
        onChange={(e) => onSelect(e.target.value === "" ? null : e.target.value)}
      >
        <option value="">Choose for me</option>
        {cameras.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
        {missing && <option value={selected}>Your camera (not plugged in right now)</option>}
      </select>
      <p className="hint">
        {missing
          ? "The camera you chose is not plugged in right now."
          : selected !== null
            ? `Using: ${cameras.find((c) => c.id === selected)?.name}`
            : automaticName
              ? `Using: ${automaticName}`
              : "No camera found yet. Plug one in."}
      </p>
    </>
  );
}
