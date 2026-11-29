import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata = {
  title: "Terms of Service",
  description: "Terms of Service - The Property Adviser",
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen bg-neutral-50">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <h1 className="font-serif">Terms of Service</h1>
            <p className="text-neutral-600">
              <em>Last updated: {new Date().toLocaleDateString()}</em>
            </p>

            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using The Property Adviser website and services, you
              accept and agree to be bound by these Terms of Service. If you do not
              agree, please do not use our services.
            </p>

            <h2>2. Use of Services</h2>
            <h3>2.1 Eligibility</h3>
            <p>
              You must be at least 18 years old to use our services. By using our
              services, you represent that you meet this requirement.
            </p>

            <h3>2.2 Acceptable Use</h3>
            <p>You agree not to:</p>
            <ul>
              <li>Provide false or misleading information</li>
              <li>Impersonate another person or entity</li>
              <li>Engage in any fraudulent activity</li>
              <li>Attempt to access unauthorized areas of our systems</li>
              <li>Interfere with or disrupt our services</li>
              <li>Use our services for any illegal purpose</li>
            </ul>

            <h2>3. Property Information</h2>
            <h3>3.1 Accuracy</h3>
            <p>
              While we strive to provide accurate and up-to-date property information,
              we cannot guarantee the accuracy, completeness, or timeliness of all
              listings. Property details, prices, and availability are subject to change
              without notice.
            </p>

            <h3>3.2 Verification</h3>
            <p>
              You should independently verify all property information, including but
              not limited to: price, square footage, amenities, MahaRERA registration,
              possession date, and legal status before making any decisions.
            </p>

            <h3>3.3 MahaRERA Compliance</h3>
            <p>
              Where provided, MahaRERA numbers are for reference only. We encourage you
              to verify project registration directly on the MahaRERA website.
            </p>

            <h2>4. AI Assistant</h2>
            <h3>4.1 Nature of Service</h3>
            <p>
              Our AI assistant is an automated tool designed to help with property
              searches and answer common questions. It is not a substitute for
              professional advice.
            </p>

            <h3>4.2 Limitations</h3>
            <p>
              The AI assistant provides information based on our database and approved
              FAQs. It does not provide:
            </p>
            <ul>
              <li>Legal advice</li>
              <li>Financial advice</li>
              <li>Investment recommendations</li>
              <li>Guaranteed property availability or pricing</li>
            </ul>

            <h3>4.3 Accuracy</h3>
            <p>
              While the AI assistant is designed to provide accurate information, it may
              occasionally provide incomplete or outdated responses. Always verify
              important details with our human agents.
            </p>

            <h2>5. User Content</h2>
            <p>
              When you submit messages, enquiries, or other content to us (via forms,
              chat, or WhatsApp), you grant us the right to use this content to provide
              and improve our services.
            </p>

            <h2>6. Intellectual Property</h2>
            <p>
              All content on our website, including text, graphics, logos, and software,
              is the property of The Property Adviser or our licensors and is protected
              by copyright and other intellectual property laws.
            </p>

            <h2>7. Disclaimer of Warranties</h2>
            <p>
              Our services are provided "as is" without warranties of any kind, either
              express or implied. We do not warrant that:
            </p>
            <ul>
              <li>Our services will be uninterrupted or error-free</li>
              <li>All property information is accurate or complete</li>
              <li>Our website is free from viruses or other harmful components</li>
            </ul>

            <h2>8. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, The Property Adviser shall not be
              liable for any indirect, incidental, special, consequential, or punitive
              damages arising from your use of our services.
            </p>

            <h2>9. Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless The Property Adviser, its
              officers, employees, and agents from any claims, damages, or expenses
              arising from your use of our services or violation of these terms.
            </p>

            <h2>10. Third-Party Services</h2>
            <p>
              Our website may contain links to third-party websites or services (e.g.,
              WhatsApp). We are not responsible for the content, privacy policies, or
              practices of these third parties.
            </p>

            <h2>11. Privacy</h2>
            <p>
              Your use of our services is also governed by our Privacy Policy. Please
              review it to understand how we collect and use your information.
            </p>

            <h2>12. Termination</h2>
            <p>
              We reserve the right to terminate or suspend your access to our services
              at any time, without notice, for conduct that we believe violates these
              terms or is harmful to other users.
            </p>

            <h2>13. Governing Law</h2>
            <p>
              These terms shall be governed by the laws of India. Any disputes shall be
              subject to the exclusive jurisdiction of the courts in Navi Mumbai,
              Maharashtra.
            </p>

            <h2>14. Changes to Terms</h2>
            <p>
              We may update these Terms of Service from time to time. The latest version
              will always be available on this page. Continued use of our services after
              changes constitutes acceptance of the new terms.
            </p>

            <h2>15. Contact Us</h2>
            <p>
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <ul>
              <li>
                <strong>Email:</strong>{" "}
                <a href="mailto:info@thepropertyadviser.com">
                  info@thepropertyadviser.com
                </a>
              </li>
              <li>
                <strong>Phone:</strong> <a href="tel:+919768768795">+91 97687 68795</a>
              </li>
            </ul>

            <h2>16. Severability</h2>
            <p>
              If any provision of these terms is found to be invalid or unenforceable,
              the remaining provisions shall remain in full force and effect.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
