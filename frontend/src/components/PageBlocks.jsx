import { useEffect } from 'react';

export function usePageMetadata(title, description) {
  useEffect(() => {
    document.title = title;
    const meta = document.querySelector("meta[name='description']");
    if (meta) {
      meta.setAttribute('content', description);
    }
  }, [title, description]);
}

export function PageHero({ label, title, text, meta = '', visual = null, outcomes = [] }) {
  return (
    <section className="page-hero">
      <div className={`inner ${visual ? 'with-visual' : ''}`}>
        <div>
          <p className="eyebrow">{label}</p>
          <h1>{title}</h1>
          <p className="lead">{text}</p>
          {meta ? (
            <div className="meta-grid">
              <div>
                <span className="kicker">Primary Audience</span>
                <p>{meta}</p>
              </div>
              <div>
                <span className="kicker">Trust Signal</span>
                <p>FCS-1965 · COP No. 26987 · Jaipur, Rajasthan</p>
              </div>
            </div>
          ) : null}
        </div>
        {visual ? (
          <figure className="page-visual">
            <img src={visual.src} alt={visual.alt} />
            <figcaption className="image-caption">
              <strong>{visual.title}</strong>
              <span>{visual.caption}</span>
            </figcaption>
          </figure>
        ) : null}
        {outcomes.length ? (
          <div className="outcome-strip">
            {outcomes.map(([outcomeTitle, body]) => (
              <div key={outcomeTitle}>
                <strong>{outcomeTitle}</strong>
                <span>{body}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function CtaBand({ title, text, label }) {
  return (
    <section className="cta-band">
      <div className="inner">
        <div>
          <p className="eyebrow">Confidential Consultation</p>
          <h2>{title}</h2>
          <p className="lead">{text}</p>
        </div>
        <a className="btn" href="/contact" data-link>
          {label}
        </a>
      </div>
    </section>
  );
}

export function ServiceBlock({ title, children }) {
  return (
    <section className="service-section">
      <div className="inner">
        <h2>{title}</h2>
        <div className="copy">{children}</div>
      </div>
    </section>
  );
}
