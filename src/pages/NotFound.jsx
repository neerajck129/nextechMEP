import { siteConfig } from '../data/siteConfig';
import useDocumentMeta from '../hooks/useDocumentMeta';
import Button from '../components/Button';

export default function NotFound() {
  useDocumentMeta(`Page not found | ${siteConfig.company}`, 'The page you are looking for does not exist.');
  return (
    <section className="page-hero page-hero--text notfound">
      <div className="container">
        <p className="eyebrow">ERROR 404</p>
        <h1 className="h1">This page doesn't exist.</h1>
        <p className="lead">The link may be broken or the page may have moved.</p>
        <Button to="/">Back to Home</Button>
      </div>
    </section>
  );
}
