import { Link } from 'react-router-dom';
import { CtaBand, PageHero, usePageMetadata } from '../components/PageBlocks';
import { services, visuals } from '../data/siteContent';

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

export default function ServicesPage() {
  usePageMetadata(
    'Corporate Advisory Services Jaipur | P K Jain & Associates',
    'Explore corporate advisory services from P K Jain & Associates including IPO readiness, PPP projects, capital restructuring, arbitration, and board governance.'
  );

  return (
    <>
      <PageHero label="Services" title="Corporate advisory for consequential business decisions." text="Standalone practice areas for promoters, SMEs, public-sector bodies, and corporates seeking precise company secretarial and finance-led advisory." visual={visuals.boardroom} />
      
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

      <CtaBand title="Need Help Choosing the Right Service?" text="Describe your requirement and the firm will route the enquiry to the relevant advisory area." label="Send an Enquiry" />
    </>
  );
}
