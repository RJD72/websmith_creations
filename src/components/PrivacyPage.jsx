import SiteLayout from "./SiteLayout";

const PrivacyPage = () => (
  <SiteLayout>
    <article className="section" id="top">
      <div className="container privacy-content">
        <h1>Privacy Policy</h1>

        <p>Last updated: January 1, 2027</p>

        <p>
          WebSmith Creations is an independent web development business based in
          Ontario, Canada. This policy explains how we collect and use
          information when you visit our website or contact us.
        </p>

        <h2>Information we collect</h2>

        <p>
          When you submit our contact form, we collect your name, email address
          and the message you provide.
        </p>

        <p>
          We use this information to respond to your enquiry, discuss potential
          projects and administer related business services.
        </p>

        <h2>Website analytics</h2>

        <p>
          We use Google Analytics to understand how visitors discover and
          interact with our website. This may include information about pages
          visited, traffic sources, devices and website interactions.
        </p>

        <p>
          Analytics is optional and is not initialized by our website until you
          allow it. Google Analytics may use cookies and similar technologies to
          collect information.
        </p>

        <p>
          Our custom analytics events do not include the name, email address or
          message entered in the contact form.
        </p>

        <h2>Analytics preferences</h2>

        <p>
          Your analytics preference is stored locally in your browser. You can
          change or withdraw your consent at any time by selecting Analytics
          preferences in the website footer.
        </p>

        <p>
          Withdrawing consent stops subsequent analytics tracking by our website
          but does not automatically delete previously collected information.
        </p>

        <h2>Third-party services</h2>

        <p>We use third-party services to operate our website:</p>

        <ul>
          <li>
            <strong>Google Analytics:</strong> optional website usage
            measurement.
          </li>
          <li>
            <strong>EmailJS:</strong> delivery of contact form enquiries to our
            email service.
          </li>
          <li>
            <strong>Hostinger:</strong> website hosting and related
            infrastructure.
          </li>
        </ul>

        <p>
          These services may process information outside Canada. Their handling
          of information is also governed by their respective privacy practices.
        </p>

        <h2>Data retention</h2>

        <p>
          Enquiries that do not result in a client relationship are retained for
          up to twelve months following the last communication, unless a longer
          retention period is necessary to meet legal obligations.
        </p>

        <p>
          Client records are retained as necessary to provide services,
          administer business relationships and meet contractual, accounting and
          legal obligations.
        </p>

        <p>
          Our Google Analytics property is configured with event-level data
          retention of two months and user-level data retention of fourteen
          months. User-level retention does not restart with new visitor
          activity. Aggregated analytics reports may remain available for longer
          periods.
        </p>

        <h2>Marketing and information sharing</h2>

        <p>
          We do not sell personal information or share it with third parties for
          marketing purposes. We do not currently operate a promotional email
          mailing list.
        </p>

        <h2>Privacy enquiries</h2>

        <p>
          If you have questions about this policy, wish to request access to or
          correction of your personal information, or have concerns about how
          your information is handled, please contact us at:
        </p>

        <p>
          <a href="mailto:rob@websmithcreations.ca">rob@websmithcreations.ca</a>
        </p>

        <h2>Changes to this policy</h2>

        <p>
          This policy may be updated as our website, services and information
          handling practices change.
        </p>
      </div>
    </article>
  </SiteLayout>
);

export default PrivacyPage;
