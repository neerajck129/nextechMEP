import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

// Horizontal 9-step slider: native scroll-snap (drag/swipe/trackpad) plus arrow controls.
export default function WorkflowSlider({ steps }) {
  const track = useRef(null);
  const [active, setActive] = useState(0);

  const go = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('.wfs-card');
    el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: 'smooth' });
  };
  const onScroll = () => {
    const el = track.current;
    const card = el.querySelector('.wfs-card');
    setActive(Math.round(el.scrollLeft / (card.offsetWidth + 24)));
  };

  return (
    <div className="wfs">
      <div className="wfs-controls">
        <span className="wfs-count">{String(Math.min(active + 1, steps.length)).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}</span>
        <div>
          <button type="button" onClick={() => go(-1)} aria-label="Previous steps"><ArrowLeft size={20} /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next steps"><ArrowRight size={20} /></button>
        </div>
      </div>
      <ol className="wfs-track" ref={track} onScroll={onScroll} tabIndex={0} aria-label="Workflow steps">
        {steps.map((s) => (
          <li key={s.id} className="wfs-card">
            <span className="wfs-num">{String(s.id).padStart(2, '0')}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
