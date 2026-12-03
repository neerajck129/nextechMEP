import { Link } from 'react-router-dom';

export default function Breadcrumb({ current }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumb">
      <ol>
        <li><Link to="/">Home</Link></li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
