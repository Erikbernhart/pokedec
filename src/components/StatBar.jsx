// Props:  label (string), value (number), max (number), color (CSS color string)
export default function StatBar({ label, value, max, color }) {
  const pct = Math.min((value / max) * 100, 100);

  return (
    <div style={{ marginBottom: 6 }}>

      {/* Label row */}
      <div style={{
        display: "flex", justifyContent: "space-between",
        fontSize: 10, marginBottom: 3,
        color: "#aaa", fontFamily: "monospace",
      }}>
        <span>{label}</span>
        <span style={{ color }}>{value}</span>
      </div>

      {/* Track */}
      <div style={{ background: "#111", borderRadius: 4, height: 5, overflow: "hidden" }}>
        {/* Fill — width is driven by the pct variable */}
        <div style={{
          width: `${pct}%`,
          height: "100%",
          background: `linear-gradient(90deg, ${color}88, ${color})`,
          borderRadius: 4,
          transition: "width 0.6s ease",
        }} />
      </div>

    </div>
  );
}