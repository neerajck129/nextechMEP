import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

// variant: 'primary' (red) | 'outline' | 'dark'
export default function Button({ to, href, variant = 'primary', children, arrow = true, className = '', ...rest }) {
  const cls = `btn btn-${variant} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <ArrowUpRight className="btn-arrow" size={18} aria-hidden="true" />}
    </>
  );
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>;
  return <button className={cls} {...rest}>{inner}</button>;
}
