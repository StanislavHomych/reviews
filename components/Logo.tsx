// A generated square logo tile — avoids shipping copyrighted brand assets while
// keeping the UI visually rich and recognizable per tool.
export function LogoTile({
  text,
  color,
  size = "md",
}: {
  text: string;
  color: string;
  size?: "sm" | "md" | "lg";
}) {
  const dim =
    size === "lg"
      ? "h-16 w-16 text-2xl rounded-2xl"
      : size === "sm"
        ? "h-9 w-9 text-sm rounded-lg"
        : "h-12 w-12 text-lg rounded-xl";
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center font-bold text-white shadow-sm ${dim}`}
      style={{ backgroundColor: color }}
      aria-hidden="true"
    >
      {text}
    </span>
  );
}
