import { CtaBand, PageHero, usePageMetadata } from '../components/PageBlocks';

export default function NotFoundPage() {
  usePageMetadata('Page Not Found | P K Jain & Associates', 'The requested page could not be found.');

  return (
    <>
      <PageHero label="404" title="Page Not Found" text="The page you requested could not be found." />
      <CtaBand title="Return to the Advisory Site" text="Explore the services or contact the firm directly." label="Go to Contact" />
    </>
  );
}
