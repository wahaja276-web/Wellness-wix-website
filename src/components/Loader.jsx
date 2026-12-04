import './Loader.css';

const Loader = () => (
  <div className="page-loader" role="status" aria-live="polite">
    <div className="page-loader__content">
      <span className="page-loader__spinner" aria-hidden="true" />
      <p className="page-loader__brand">LUMORA</p>
      <p className="page-loader__message">A moment for well-being</p>
      <span className="sr-only">Loading</span>
    </div>
  </div>
);

export default Loader;
