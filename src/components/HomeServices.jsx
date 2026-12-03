import { ArrowUpRight } from 'lucide-react';
import { services } from '../data/services';
import Img from './Img';

// Image tiles with numbered titles — "Design Services" grid.
export default function HomeServices() {
  return (
    <ul className="svc-grid" data-stagger>
      {services.map((s, i) => (
        <li key={s.id} className="svc-tile" tabIndex={0}>
          <Img src={s.image} alt={`${s.title} (placeholder image)`} width={1200} height={1000} />
          <span className="svc-num">0{i + 1}</span>
          <div className="svc-text">
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </div>
          <ArrowUpRight className="svc-arrow" size={24} aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}
