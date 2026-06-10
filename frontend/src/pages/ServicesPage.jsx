import { Link } from 'react-router-dom';
import { CtaBand, PageHero, usePageMetadata } from '../components/PageBlocks';
import { services, visuals } from '../data/siteContent';

function serviceTiles() {
  return services.map((service, index) => (
    <Link key={service.slug} className="tile link" to={`/services/${service.slug}`} data-link>
      <span className="number">{String(index + 1).padStart(2, '0')}</span>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
    </Link>
  ));
}

export default function ServicesPage() {
  usePageMetadata(
    'Corporate Advisory Services Jaipur | P K Jain & Associates',
    'Explore corporate advisory services from P K Jain & Associates including IPO readiness, PPP projects, capital restructuring, arbitration, and board governance.'
  );

  return (
    <>
      <PageHero label="Services" title="Corporate advisory for consequential business decisions." text="Standalone practice areas for promoters, SMEs, public-sector bodies, and corporates seeking precise company secretarial and finance-led advisory." visual={visuals.boardroom} />
      <section className="section">
        <div className="inner">
          <div className="grid cols-3">{serviceTiles()}</div>
        </div>
      </section>
      <CtaBand title="Need Help Choosing the Right Service?" text="Describe your requirement and the firm will route the enquiry to the relevant advisory area." label="Send an Enquiry" />
    </>
  );
}
