import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy - The Property Adviser",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen bg-neutral-50">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <h1 className="font-serif">Privacy Policy</h1>
            <p className="text-neutral-600">
              <em>Last updated: {new Date().toLocaleDateString()}</em>
            </p>

            <h2>Introduction</h2>
            <p>
              The Property Adviser ("we", "our", or "us") respects your privacy and is
              committed to protecting your personal data. This privacy policy explains
              how we collect, use, and safeguard your information when you use our
              website and services.
            </p>

            <h2>Information We Collect</h2>
            <h3>Personal Information</h3>
            <p>We collect the following personal information when you:</p>
            <ul>
              <li>
                <strong>Fill out forms:</strong> Name, phone number, email address
              </li>
              <li>
                <strong>Chat with our AI assistant:</strong> Name, phone, property
                preferences (budget, area, BHK), and conversation messages
              </li>
              <li>
                <strong>Message us on WhatsApp:</strong> Phone number and message
                content
              </li>
              <li>
                <strong>Book a site visit:</strong> Name, phone, preferred date and
                time
              </li>
            </ul>

            <h3>Usage Information</h3>
            <p>
              We automatically collect information about how you use our website,
              including pages visited, time spent, and device information.
            </p>

            <h2>How We Use Your Information</h2>
            <p>We use your personal data to:</p>
            <ul>
              <li>Respond to your property enquiries</li>
              <li>Coordinate site visits and viewings</li>
              <li>Provide property recommendations</li>
              <li>Send updates about properties you're interested in</li>
              <li>Improve our services and website</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2>Who Can Access Your Data</h2>
            <p>Your personal data may be accessed by:</p>
            <ul>
              <li>
                <strong>Our sales agents:</strong> To follow up on your enquiries
              </li>
              <li>
                <strong>Our admins:</strong> To manage leads and conversations
              </li>
              <li>
                <strong>AI assistant:</strong> To provide instant responses
              </li>
            </ul>
            <p>
              We do <strong>not</strong> sell, rent, or share your personal data with
              third parties for marketing purposes.
            </p>

            <h2>Data Retention</h2>
            <ul>
              <li>
                <strong>Lead records:</strong> Retained for 2 years after last activity
              </li>
              <li>
                <strong>Web chat conversations:</strong> Retained for 90 days
              </li>
              <li>
                <strong>WhatsApp conversations:</strong> Retained for 1 year (as
                required by Meta)
              </li>
            </ul>
            <p>
              After these periods, your data will be anonymized (name, phone, email
              removed) but aggregated statistics may be retained for business analytics.
            </p>

            <h2>Your Rights (DPDP Act Compliance)</h2>
            <p>Under India's Digital Personal Data Protection Act, you have the right to:</p>
            <ul>
              <li>
                <strong>Access:</strong> Request a copy of your personal data
              </li>
              <li>
                <strong>Correct:</strong> Request corrections to inaccurate data
              </li>
              <li>
                <strong>Delete:</strong> Request deletion of your personal data
              </li>
              <li>
                <strong>Withdraw consent:</strong> Opt out of communications at any time
              </li>
            </ul>
            <p>
              To exercise any of these rights, contact us at{" "}
              <a href="mailto:privacy@thepropertyadviser.com">
                privacy@thepropertyadviser.com
              </a>
              .
            </p>

            <h2>WhatsApp Opt-Out</h2>
            <p>
              To stop receiving WhatsApp messages, reply <strong>STOP</strong> to any
              message. You will immediately be unsubscribed.
            </p>

            <h2>Consent</h2>
            <p>
              Before storing your contact details, we always ask for your explicit
              consent through:
            </p>
            <ul>
              <li>Checkbox on forms</li>
              <li>Confirmation prompt in the AI assistant chat</li>
              <li>WhatsApp consent message</li>
            </ul>

            <h2>Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect
              your data, including:
            </p>
            <ul>
              <li>Encryption of data in transit (HTTPS)</li>
              <li>Secure database with access controls</li>
              <li>Regular security audits</li>
              <li>Staff training on data protection</li>
            </ul>

            <h2>Cookies</h2>
            <p>
              We use essential cookies to ensure the website functions properly. We do
              not use tracking or advertising cookies.
            </p>

            <h2>Changes to This Policy</h2>
            <p>
              We may update this privacy policy from time to time. The latest version
              will always be available on this page with the updated date.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have any questions about this privacy policy or how we handle your
              data, please contact us:
            </p>
            <ul>
              <li>
                <strong>Email:</strong>{" "}
                <a href="mailto:privacy@thepropertyadviser.com">
                  privacy@thepropertyadviser.com
                </a>
              </li>
              <li>
                <strong>Phone:</strong> <a href="tel:+919768768795">+91 97687 68795</a>
              </li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
