import { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Img from './Img';

export default function ProjectLightbox({ items, index, onClose, onChange, returnFocusTo }) {
  const dialog = useRef(null);
  const closeBtn = useRef(null);
  const project = items[index];

  const prev = useCallback(() => onChange((index - 1 + items.length) % items.length), [index, items.length, onChange]);
  const next = useCallback(() => onChange((index + 1) % items.length), [index, items.length, onChange]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      returnFocusTo?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'Tab' && dialog.current) {
        const f = dialog.current.querySelectorAll('button');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, prev, next]);

  if (!project) return null;
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={project.title} ref={dialog}
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <button ref={closeBtn} type="button" className="lb-btn lb-close" onClick={onClose} aria-label="Close">
        <X size={26} />
      </button>
      {items.length > 1 && (
        <button type="button" className="lb-btn lb-prev" onClick={prev} aria-label="Previous project">
          <ChevronLeft size={28} />
        </button>
      )}
      <figure className="lb-figure">
        <div className="lb-img"><Img key={project.id} src={project.image} alt={`${project.title} — ${project.category}`} priority width={1400} height={1000} /></div>
        <figcaption>
          <p className="eyebrow">{project.category}</p>
          <h2>{project.title}</h2>
          {(project.location || project.year) && <p className="lb-meta">{[project.location, project.year].filter(Boolean).join(' · ')}</p>}
          {project.description && <p>{project.description}</p>}
          <p className="lb-count" aria-live="polite">{index + 1} / {items.length}</p>
        </figcaption>
      </figure>
      {items.length > 1 && (
        <button type="button" className="lb-btn lb-next" onClick={next} aria-label="Next project">
          <ChevronRight size={28} />
        </button>
      )}
    </div>
  );
}
