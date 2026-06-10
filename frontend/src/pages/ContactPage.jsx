import { useState } from 'react';
import { PageHero, usePageMetadata } from '../components/PageBlocks';
import { services, visuals } from '../data/siteContent';

function Field({ label, type, name, required = false }) {
  return (
    <div className="field">
      <label htmlFor={name}>
        {label}
        {required ? ' *' : ''}
      </label>
      <input id={name} name={name} type={type} required={required} />
    </div>
  );
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  usePageMetadata(
    'Contact CS Pradeep Kumar Jain | Company Secretary Jaipur',
    'Contact P K Jain & Associates in Jaipur for a confidential corporate advisory consultation.'
  );

  return (
    <>
      <PageHero label="Contact" title="Get in Touch" text="Whether you are restructuring capital, preparing for an IPO, or navigating a corporate dispute, we welcome your enquiry." visual={visuals.governance} />
      <section className="section">
        <div className="inner contact-grid">
          <div>
            <p className="eyebrow">Contact Details</p>
            <h2>All enquiries are handled in strict confidence.</h2>
            <div className="contact-list">
              <a href="tel:+919413300426">+91 9413300426</a>
              <a href="tel:+918000613680">+91 8000613680</a>
              <a href="mailto:pradeepjaincs@gmail.com">pradeepjaincs@gmail.com</a>
              <a href="https://www.linkedin.com/in/pradeepjain-48b69435" target="_blank" rel="noreferrer">linkedin.com/in/pradeepjain-48b69435</a>
              <span>Jaipur, Rajasthan, India</span>
            </div>
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
              event.currentTarget.reset();
            }}
          >
            <div className={`notice ${submitted ? 'visible' : ''}`}>Thank you. CS Pradeep Kumar Jain will review your enquiry and respond within 24-48 hours.</div>
            <Field label="Full Name" type="text" name="name" required />
            <Field label="Company / Organisation Name" type="text" name="company" />
            <Field label="Email Address" type="email" name="email" required />
            <Field label="Phone Number" type="tel" name="phone" />
            <div className="field">
              <label htmlFor="service">Service Area of Interest</label>
              <select id="service" name="service" defaultValue="General Enquiry">
                <option>General Enquiry</option>
                {services.map((service) => (
                  <option key={service.slug}>{service.title}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="message">Message / Brief Description of Requirement</label>
              <textarea id="message" name="message"></textarea>
            </div>
            <button className="btn" type="submit">Send Enquiry</button>
            <p className="kicker">Your details will not be shared with any third party.</p>
          </form>
        </div>
      </section>
    </>
  );
}
