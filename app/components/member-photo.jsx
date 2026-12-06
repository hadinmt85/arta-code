export default function MemberPhoto({
  member,
  className = "",
  variant = "circle",
  loading = "lazy",
  width,
  height,
}) {
  if (member.photo) {
    return (
      <img
        className={className}
        src={member.photo}
        alt={member.name}
        width={width}
        height={height}
        loading={loading}
      />
    );
  }

  return (
    <span
      className={`${className} member-fallback member-fallback--${variant}`}
      role="img"
      aria-label={member.name}
      style={{ "--accent": member.color }}
    >
      <span className="member-fallback__initial" aria-hidden="true">
        {member.initial}
      </span>
    </span>
  );
}
