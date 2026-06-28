import { Link } from 'react-router-dom';
import { CtaBand, usePageMetadata } from '../components/PageBlocks';
import { credentials, serviceExperience, services, visuals } from '../data/siteContent';

function serviceTiles(filteredServices, allServices) {
  return filteredServices.map((service) => {
    const globalIndex = allServices.findIndex((s) => s.slug === service.slug);
    return (
      <Link key={service.slug} className="tile link" to={`/services/${service.slug}`} data-link>
        <span className="number">{String(globalIndex + 1).padStart(2, '0')}</span>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
      </Link>
    );
  });
}

export default function HomePage() {
  usePageMetadata(
    'CS Pradeep Kumar Jain | Company Secretary Jaipur | P K Jain & Associates',
    'Fellow Company Secretary in Jaipur advising on capital restructuring, IPO readiness, PPP advisory, corporate debt restructuring, arbitration and joint ventures.'
  );
  return (
    <>
      <section className="hero">
        <div className="inner">
          <div>
            <p className="eyebrow">P K Jain & Associates · Jaipur</p>
            <h1>40 Years of Corporate Advisory. One Trusted Name in Jaipur.</h1>
            <p className="lead">CS Pradeep Kumar Jain - Fellow Company Secretary (FCS-1965) advising promoters, SMEs, corporates, and public-sector bodies across complex corporate transactions.</p>
            <div className="button-row">
              <a className="btn" href="/contact" data-link>
                Schedule a Consultation
              </a>
              <a className="btn secondary" href="/services" data-link>
                Explore Services
              </a>
            </div>
          </div>
          <figure className="hero-visual">
            <div className="hero-image-frame">
              <img src={visuals.boardroom.src} alt="Premium boardroom table with advisory papers and a fountain pen" />
            </div>
            <figcaption className="hero-panel">
              <strong>Fellow Member ICSI · FCS-1965</strong>
              <p>Certificate of Practice No. 26987 · Capital Restructuring · IPO Readiness · PPP Advisory · Arbitration · Jaipur, Rajasthan</p>
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="section">
        <div className="inner">
          <div className="grid cols-4">
            {credentials.map(([name, text]) => (
              <div className="tile" key={name}>
                <span className="kicker">{name}</span>
                <h3>{text}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="inner">
          <div className="section-head">
            <div>
              <p className="eyebrow">Compliance Services</p>
              <h2>Statutory and environmental compliance frameworks.</h2>
            </div>
            <p>Managing MCA compliances, carbon compliance, and organizational HR solutions to ensure corporate and regulatory health.</p>
          </div>
          <div className="grid cols-3">{serviceTiles(services.filter(s => ['mca-compliances', 'carbon-compliance', 'hr-solutions'].includes(s.slug)), services)}</div>
        </div>
      </section>

      <section className="section">
        <div className="inner">
          <div className="section-head">
            <div>
              <p className="eyebrow">PPP & Infrastructure</p>
              <h2>Public-private partnership structures and bid advisory.</h2>
            </div>
            <p>Structuring private sector participation in infrastructure projects and managing the Swiss Challenge Method process.</p>
          </div>
          <div className="grid cols-3">{serviceTiles(services.filter(s => s.slug === 'ppp-projects'), services)}</div>
        </div>
      </section>

      <section className="section soft">
        <div className="inner">
          <div className="section-head">
            <div>
              <p className="eyebrow">Other Services</p>
              <h2>Capital restructuring, transaction readiness, and governance.</h2>
            </div>
            <p>From IPO readiness and debt restructuring to promoter dispute resolution and board oversight.</p>
          </div>
          <div className="grid cols-3">{serviceTiles(services.filter(s => !['mca-compliances', 'carbon-compliance', 'hr-solutions', 'ppp-projects'].includes(s.slug)), services)}</div>
        </div>
      </section>
      <section className="split feature-split">
        <div className="inner">
          <figure className="feature-image">
            <img src={visuals.boardroom.src} alt="Corporate advisory documents arranged on a refined boardroom table" />
            <figcaption className="image-caption">
              <strong>Board-level clarity</strong>
              <span>Governance, finance, and transaction readiness.</span>
            </figcaption>
          </figure>
          <div>
            <p className="eyebrow">Profile</p>
            <h2>A name built over four decades.</h2>
            <div className="copy">
              <p>CS Pradeep Kumar Jain began as a corporate advisor, working in multiple areas, and is now leading a team of experts in the corporate advisory field. P K Jain & Associates is an India-based corporate advisory firm where 18 experts in the field have joined the practice and are developing projects, drawing on CS Jain's 40+ years of corporate experience spanning state PSU leadership, World Bank advisory exposure, and Rajasthan PPP Finance Expert roles.</p>
              <div className="signature-list">
                <div><span>01</span><p>Corporate law and finance experience across PSU, government, and private advisory roles.</p></div>
                <div><span>02</span><p>Transaction-oriented guidance across capital restructuring, IPO readiness, and promoter matters.</p></div>
                <div><span>03</span><p>Confidential consultation for founders, boards, and management teams making consequential decisions.</p></div>
              </div>
              <a className="btn secondary" href="/about" data-link>
                Read Full Profile
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="split accent-band">
        <div className="inner">
          <div>
            <figure className="image-card compact">
              <img src={serviceExperience['ppp-projects'].visual.src} alt="Infrastructure project model and bid documents for PPP advisory" />
              <figcaption className="image-caption">
                <strong>PPP Advisory</strong>
                <span>Bid strategy · finance · compliance.</span>
              </figcaption>
            </figure>
          </div>
          <div className="callout">
            <p className="eyebrow">Public-Sector Credibility</p>
            <h2>Trusted by the Government of Rajasthan.</h2>
            <p>Served as Finance Expert - PPP with the Government of Rajasthan for nearly five years, leading infrastructure development through PPP mode, restructuring analysis, and bid document preparation.</p>
            <p className="lead">Relevant institutional experience includes RSMML, RSIC, RREC, HCM RIPA, Rajasthan State Forest Development Corporation, Enertrak Instruments, and Global Climate Decode.</p>
            <div className="org-line">{['RSMML', 'RSIC', 'RREC', 'HCM RIPA', 'Rajasthan Forest Development Corporation', 'Global Climate Decode'].map((org) => (<span className="pill" key={org}>{org}</span>))}</div>
          </div>
        </div>
      </section>
      <CtaBand title="Let's Discuss Your Requirements" text="Whether you are restructuring capital, preparing for an IPO, or navigating a promoter dispute, reach out for a confidential consultation." label="Send an Enquiry" />
    </>
  );
}
