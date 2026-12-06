export default function SectionHead({
  index,
  kicker,
  title,
  lead,
  light = false,
  titleId,
}) {
  return (
    <div className={`section-head${light ? " section-head--light" : ""}`}>
      <span className="kicker">
        <span className="kicker__index">{index}</span>
        {kicker}
      </span>
      <h2 id={titleId}>{title}</h2>
      {lead && <p className="section-head__lead">{lead}</p>}
    </div>
  );
}
