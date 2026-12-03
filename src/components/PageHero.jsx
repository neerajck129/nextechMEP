import Breadcrumb from './Breadcrumb';
import Split from './Split';
import Img from './Img';

export default function PageHero({ crumb, eyebrow, title, text, image, alt }) {
  return (
    <section className="page-hero">
      <div className="container">
        <Breadcrumb current={crumb} />
        <p className="eyebrow" data-fade>{eyebrow}</p>
        <Split as="h1" text={title} className="h1" />
        <p className="lead page-hero-text" data-fade data-delay="0.3">{text}</p>
      </div>
      <div className="container">
        <div className="hero-media wide-media" data-mask data-delay="0.2">
          <Img src={image} alt={alt} priority width={2000} height={900} />
        </div>
      </div>
    </section>
  );
}
