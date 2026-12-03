import { Fragment } from 'react';

// Splits text into masked words so headings can be revealed by useReveal ([data-split]).
// The space sits OUTSIDE the overflow-hidden mask so words never run together.
export default function Split({ as: Tag = 'h2', text, className = '', delay = 0, ...rest }) {
  return (
    <Tag className={className} aria-label={text} data-split data-delay={delay} {...rest}>
      {text.split(' ').map((w, i) => (
        <Fragment key={i}>
          <span className="split-mask" aria-hidden="true">
            <span className="split-word" data-word>{w}</span>
          </span>
          {' '}
        </Fragment>
      ))}
    </Tag>
  );
}
