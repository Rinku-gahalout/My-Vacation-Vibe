export default function SectionTitle({ eyebrow, title, subtitle, light, align = 'center' }) {
  return (
    <div className={`section-head text-${align} ${light ? 'light' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
