import { Link } from 'react-router-dom';
import { CtaBand, PageHero, usePageMetadata } from '../components/PageBlocks';
import { associates, timeline, visuals } from '../data/siteContent';

export default function AboutPage() {
  usePageMetadata(
    'About CS Pradeep Kumar Jain | Fellow Company Secretary | 40 Years Experience Jaipur',
    'Learn about CS Pradeep Kumar Jain FCS-1965, Practicing Company Secretary in Jaipur with 40 years experience across PPP, IPO, restructuring and corporate advisory.'
  );

  return (
    <>
      <PageHero label="About" title="40 Years. One Practice. Hundreds of Transactions." text="CS Pradeep Kumar Jain FCS-1965 | Practicing Company Secretary, Jaipur" visual={visuals.governance} />
      <section className="section">
        <div className="inner">
          <div className="grid cols-4">
            {['FCS-1965 | Fellow Member, ICSI', 'COP No. 26987 | Certificate of Practice', 'M.A. Economics | Delhi School of Economics', '40+ Years | Corporate Practice'].map((item) => (
              <div className="tile" key={item}>
                <span className="kicker">Credential</span>
                <h3>{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="split soft">
        <div className="inner">
          <div>
            <p className="eyebrow">Professional Biography</p>
            <h2>Experience across corporate law, finance, governance, and public infrastructure.</h2>
          </div>
          <div className="copy">
            <p>CS Pradeep Kumar Jain began his professional journey as a corporate advisor, working in multiple areas, and is now leading a team of experts in the corporate advisory field. P K Jain & Associates is an India-based corporate advisory firm. To expand its reach and support complex transactions, 18 experts in the field have joined the practice and are developing projects alongside him, bringing specialized corporate law, finance, and climate compliance expertise.</p>
            <p>Over his career, CS Jain has managed significant government projects, including serving as Finance Expert - PPP for the Government of Rajasthan, leading the rollout of the state's infrastructure development plan. He previously spent nearly two decades at Rajasthan State Mines Development Corporation as Senior Manager (Finance) and Company Secretary, and served at Rajasthan State Renewable Energy Development Corporation overseeing wind and solar project financing.</p>
            <p>His appointment as Associate Professor at HCM Rajasthan Institute of Public Administration reflected his command of finance, complemented by a World Bank assignment on financial assessment and good governance. Today, through the firm's network of experts, P K Jain & Associates delivers transaction-oriented guidance across capital restructuring, IPO readiness, debt restructuring, and public-private partnerships.</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="inner content-grid">
          <div>
            <p className="eyebrow">Career Timeline</p>
            <h2>A chronological view of public, PSU, academic, and advisory roles.</h2>
          </div>
          <div className="timeline">
            {timeline.map(([year, role, text]) => (
              <div className="timeline-item" key={`${year}-${role}`}>
                <time>{year}</time>
                <div>
                  <h3>{role}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="inner">
          <div className="section-head">
            <div>
              <p className="eyebrow">Education & Expertise</p>
              <h2>Grounded in economics, company law, finance, and governance.</h2>
            </div>
            <p>Post Graduate from Delhi School of Economics (M.A. Economics), specialization in financial management and taxation · MBA Economics - IGNOU · Fellow Company Secretary - ICSI · PG Diploma in Labour Laws, Personnel Management & Industrial Relations.</p>
          </div>
          <div className="org-line">{['Capital Restructuring', 'IPO Readiness', 'PPP Projects', 'Joint Ventures', 'Corporate Debt Restructuring', 'Arbitration', 'Private Equity via NBFC', 'Promoter Dispute Resolution', 'Corporate Governance', 'SEBI Compliance', 'Carbon Compliance', 'Complete HR Solution', 'Compliances under MCA', 'Professional Setup Services'].map((item) => (<span className="pill" key={item}>{item}</span>))}</div>
        </div>
      </section>
      <section className="section">
        <div className="inner">
          <div className="section-head">
            <div>
              <p className="eyebrow">Our Associates</p>
              <h2>A growing network of corporate, finance, and climate specialists.</h2>
            </div>
            <p>Key specialists collaborating on custom transactions, compliance calendars, and environmental frameworks. Select an associate to view their profile.</p>
          </div>
          <div className="grid cols-3">
            {associates.map((associate) => (
              <Link to={`/associates/${associate.slug}`} className="tile link" data-link key={associate.slug}>
                <span className="number">{associate.qualification}</span>
                <h3>{associate.name}</h3>
                <p>{associate.bio}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Speak Directly With CS Pradeep Kumar Jain" text="All enquiries are reviewed personally and handled in strict confidence." label="Get in Touch" />
    </>
  );
}
