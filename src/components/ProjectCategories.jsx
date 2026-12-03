import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { categories } from '../data/projects';

// Large typographic category list ("Our Projects") linking to the filtered gallery.
export default function ProjectCategories() {
  const items = categories.slice(1);
  return (
    <ul className="cat-list" data-stagger>
      {items.map((c, i) => (
        <li key={c}>
          <Link to="/projects">
            <span className="cat-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="cat-name">{c}</span>
            <ArrowUpRight size={26} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
