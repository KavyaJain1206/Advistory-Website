import { Link, useParams } from 'react-router-dom';
import { CtaBand, PageHero, ServiceBlock, usePageMetadata } from '../components/PageBlocks';
import { serviceExperience, services, visuals } from '../data/siteContent';
import NotFoundPage from './NotFoundPage';

export default function ServicePage() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const related = services.filter((item) => item.slug !== service.slug).slice(0, 5);
  const experience = serviceExperience[service.slug] || { visual: visuals.boardroom, outcomes: [] };

  usePageMetadata(`${service.seo} | P K Jain & Associates`, service.description);

  return (
    <>
      <PageHero label={service.title} title={service.title} text={service.description} meta={service.audience} visual={experience.visual} outcomes={experience.outcomes} />
      <div className="service-body">
        <ServiceBlock title="What This Means For You">
          <figure className="service-visual">
            <img src={experience.visual.src} alt={experience.visual.alt} />
            <figcaption className="image-caption">
              <strong>{experience.visual.title}</strong>
              <span>{experience.visual.caption}</span>
            </figcaption>
          </figure>
          <p>{service.definition}</p>
        </ServiceBlock>
        <ServiceBlock title="What We Do">
          <ul>
            {service.work.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </ServiceBlock>
        <ServiceBlock title="Who It Is For">
          <p>{service.audience}</p>
        </ServiceBlock>
        <ServiceBlock title="Our Approach">
          <p>{service.approach}</p>
        </ServiceBlock>
        <ServiceBlock title="Why CS Pradeep Kumar Jain">
          <p>{service.why}</p>
          {service.highlight ? (
            <div className="callout">
              <strong>{service.highlight}</strong>
              <p>This credential is central to the firm's PPP and infrastructure advisory work.</p>
            </div>
          ) : null}
        </ServiceBlock>
        <ServiceBlock title={service.slug === 'ppp-projects' ? 'Related Services' : 'Other Services'}>
          <div className="related">
            {related.map((item) => (
              <Link className="pill" to={`/services/${item.slug}`} data-link key={item.slug}>
                {item.title}
              </Link>
            ))}
          </div>
        </ServiceBlock>
      </div>
      <CtaBand title={service.cta} text="Speak with CS Pradeep Kumar Jain for a confidential consultation." label="Get in Touch" />
    </>
  );
}
