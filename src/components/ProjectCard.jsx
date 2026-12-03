import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Img from './Img';

// Shows as a button (opens lightbox) or a link (to). Caption is always visible — no hover dependency.
export default function ProjectCard({ project, layout = 'std', onOpen, to }) {
  const body = (
    <>
      <Img src={project.image} alt={`${project.title} — ${project.category}`} width={1400} height={1000} />
      <span className="pcard-label">
        <strong>{project.title}</strong>
        <small>{project.category}{project.location ? ` · ${project.location}` : ''}</small>
      </span>
      <span className="pcard-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
    </>
  );
  const cls = `pcard c-${layout}`;
  if (to) return <Link to={to} className={cls}>{body}</Link>;
  return (
    <button type="button" className={cls} onClick={(e) => onOpen?.(project, e.currentTarget)} aria-haspopup="dialog">
      {body}
    </button>
  );
}
