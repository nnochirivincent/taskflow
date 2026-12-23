
export default function StatCard({
  label,
  value,
  icon: Icon,
  tone,
  color,
}) {
  const iconStyle = color
    ? {
        color,
        backgroundColor: `${color}1A`,
      }
    : {};

  return (
    <div className="stat-card">
      <div
        className={`stat-icon ${tone || ""}`}
        style={iconStyle}
      >
        {Icon && <Icon size={22} />}
      </div>

      <div className="stat-value">{value}</div>

      <div className="muted">{label}</div>
    </div>
  );
}
