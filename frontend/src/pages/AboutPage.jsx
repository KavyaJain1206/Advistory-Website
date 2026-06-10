import { CtaBand, PageHero, usePageMetadata } from '../components/PageBlocks';
import { timeline, visuals } from '../data/siteContent';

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
            <p>CS Pradeep Kumar Jain began his professional journey as a Lecturer in Accountancy and Economics at Mayo College, Ajmer, before transitioning into corporate secretarial work at Instrumentation Limited, Kota, a Government of India enterprise.</p>
            <p>He then spent nearly two decades at Rajasthan State Mines Development Corporation, rising to Senior Manager (Finance) and Company Secretary. During this tenure, he managed the transition during the merger of RSMDC with RSMML, a complex restructuring exercise that shaped his understanding of capital structures, joint ventures, and regulatory frameworks.</p>
            <p>At Rajasthan State Renewable Energy Development Corporation, he served as General Manager (Finance) and Company Secretary, overseeing project financing for wind and solar energy assets including the corporation's 25 MW wind farm at Jaisalmer.</p>
            <p>His appointment as Associate Professor at HCM Rajasthan Institute of Public Administration reflected his dual command of finance and governance. During this period, he also served on a World Bank assignment on financial assessment and good governance.</p>
            <p>Returning to RSMML as Deputy General Manager and Company Secretary, CS Jain handled SEBI compliance, IPO and listing matters, joint ventures, and corporate governance for a major state mineral company.</p>
            <p>From 2013 to 2018, he served as Finance Expert - PPP for the Government of Rajasthan, leading the rollout of the state's infrastructure development plan through Public-Private Partnership mode.</p>
            <p>Today, through P K Jain & Associates, he advises promoters, SMEs, and corporates across capital restructuring, IPO readiness, corporate debt restructuring, arbitration, and public-private partnership transactions.</p>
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
            <p>M.A. Economics - Delhi School of Economics · MBA Economics - IGNOU · Fellow Company Secretary - ICSI · PG Diploma in Labour Laws, Personnel Management & Industrial Relations.</p>
          </div>
          <div className="org-line">{['Capital Restructuring', 'IPO Readiness', 'PPP Projects', 'Joint Ventures', 'Corporate Debt Restructuring', 'Arbitration', 'Private Equity via NBFC', 'Promoter Dispute Resolution', 'Corporate Governance', 'SEBI Compliance'].map((item) => (<span className="pill" key={item}>{item}</span>))}</div>
        </div>
      </section>
      <CtaBand title="Speak Directly With CS Pradeep Kumar Jain" text="All enquiries are reviewed personally and handled in strict confidence." label="Get in Touch" />
    </>
  );
}
