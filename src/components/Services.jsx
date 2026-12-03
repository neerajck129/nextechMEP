import { useState } from 'react';
import { services } from '../data/services';
import ServiceItem from './ServiceItem';
import Img from './Img';

// Editorial list with a sticky image preview on large screens.
export default function Services() {
  const [active, setActive] = useState(0);
  return (
    <div className="services-layout">
      <ul className="services-list" data-stagger>
        {services.map((s, i) => (
          <ServiceItem key={s.id} service={s} index={i} active={i === active} onActivate={() => setActive(i)} />
        ))}
      </ul>
      <div className="services-preview" aria-hidden="true">
        <div className="preview-frame">
          {services.map((s, i) => (
            <div key={s.id} className={`preview-img ${i === active ? 'is-active' : ''}`}>
              <Img src={s.image} alt="" width={1200} height={1000} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
