import { PixelWave } from "../components/pixels";

export function NotFound() {
  return (
    <div className="notfound-wrap">
      <PixelWave dark={false} />
      <div className="wrap notfound">
        <p className="label-mono page-kicker">
          <span className="kicker-dot" aria-hidden="true" /> Error 404
        </p>
        <h1 className="page-title">Page not found.</h1>
        <p>That page doesn't exist. Go back to the home page to find what you need.</p>
        <a className="btn btn-primary" href="#home">
          <span className="sq" aria-hidden="true" />
          Back to home <span className="arrow">→</span>
        </a>
      </div>
    </div>
  );
}
