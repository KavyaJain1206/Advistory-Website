import { Link, useParams } from 'react-router-dom';
import { CtaBand, PageHero, ServiceBlock, usePageMetadata } from '../components/PageBlocks';
import { associates, visuals } from '../data/siteContent';
import NotFoundPage from './NotFoundPage';

export default function AssociatePage() {
  const { slug } = useParams();
  const associate = associates.find((item) => item.slug === slug);

  if (!associate) {
    return <NotFoundPage />;
  }

  usePageMetadata(`${associate.name} | ${associate.role} | P K Jain & Associates`, associate.bio);

  return (
    <>
      <PageHero
        label="Associate Profile"
        title={associate.name}
        text={associate.role}
        meta={associate.qualification}
        visual={visuals.governance}
      />
      <div className="service-body">
        <ServiceBlock title="About the Associate">
          <p>{associate.bio}</p>
        </ServiceBlock>
        <ServiceBlock title="Expertise & Focus Areas">
          <p>Collaborates with P K Jain & Associates on complex assignments, specializing in {associate.role.toLowerCase()} and related statutory compliance frameworks.</p>
        </ServiceBlock>
        <ServiceBlock title="Professional Biography">
          <p>{associate.details || `Qualifications and detailed briefings for ${associate.name} will be added progressively after the initial launch.`}</p>
        </ServiceBlock>
        <ServiceBlock title="Our Team">
          <div className="related">
            <Link className="pill" to="/about" data-link>
              ← Back to About Us
            </Link>
            {associates.filter((item) => item.slug !== associate.slug).map((item) => (
              <Link className="pill" to={`/associates/${item.slug}`} data-link key={item.slug}>
                {item.name}
              </Link>
            ))}
          </div>
        </ServiceBlock>
      </div>
      <CtaBand title={`Get in Touch with ${associate.name}`} text="Enquiries are routed to the relevant associate under supervision." label="Contact Firm" />
    </>
  );
}
