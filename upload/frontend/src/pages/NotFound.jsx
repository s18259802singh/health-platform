import { Link } from 'react-router-dom';
import usePageMeta from '../lib/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found', '', { noindex: true });
  return (
    <div className="page empty-page">
      <p className="app-eyebrow">404</p>
      <h1 className="app-heading">That page doesn’t exist</h1>
      <p className="app-subtext">The link may be out of date, or the page has moved.</p>
      <Link to="/" className="banner-button">Back to home</Link>
    </div>
  );
}
