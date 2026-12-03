import Split from './Split';
import Button from './Button';

export default function CTA({ title, text, primary, secondary }) {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="container cta-inner">
        <Split as="h2" text={title} className="h2 cta-title" id="cta-title" />
        {text && <p className="lead" data-fade>{text}</p>}
        <div className="cta-actions" data-fade data-delay="0.1">
          <Button to={primary.to}>{primary.label}</Button>
          {secondary && <Button to={secondary.to} variant="outline">{secondary.label}</Button>}
        </div>
      </div>
    </section>
  );
}
