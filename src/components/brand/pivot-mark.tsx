/**
 * Four-colour ring used as the assistant's mark. It echoes the multi-colour
 * "o" in the Pivot logo, using the theme's pink, orange, lime and light blue.
 */
export function PivotMark({ className }: { className?: string }) {
  const r = 8.5;
  const quarter = (Math.PI * 2 * r) / 4;
  const gap = 1.2;
  const colours = ["#e25494", "#fbaf44", "#99c558", "#46b0d4"];
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      {colours.map((colour, i) => (
        <circle
          key={colour}
          cx="12"
          cy="12"
          r={r}
          stroke={colour}
          strokeWidth="4.5"
          strokeDasharray={`${quarter - gap} ${quarter * 3 + gap}`}
          strokeDashoffset={-i * quarter}
          transform="rotate(-90 12 12)"
        />
      ))}
    </svg>
  );
}
