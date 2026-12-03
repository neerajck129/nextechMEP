import Split from './Split';

export default function SectionHeading({ eyebrow, title, text, as = 'h2', className = '' }) {
  return (
    <div className={`section-heading ${className}`}>
      {eyebrow && <p className="eyebrow" data-fade>{eyebrow}</p>}
      <Split as={as} text={title} className="h2" />
      {text && <p className="lead" data-fade data-delay="0.15">{text}</p>}
    </div>
  );
}
