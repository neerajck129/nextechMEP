import { ArrowUpRight } from 'lucide-react';
import Img from './Img';

export default function ServiceItem({ service, index, active, onActivate }) {
  return (
    <li
      className={`service-item ${active ? 'is-active' : ''}`}
      onMouseEnter={onActivate}
      onFocus={onActivate}
    >
      <div className="service-thumb">
        <Img src={service.image} alt={`${service.title} placeholder`} width={1200} height={1000} />
      </div>
      <span className="service-num">0{index + 1}</span>
      <div className="service-body" tabIndex={0}>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
      </div>
      <ArrowUpRight className="service-arrow" size={22} aria-hidden="true" />
    </li>
  );
}
