"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content" className="pt-32 pb-20">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/launchpad"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Launchpad
            </Link>

            <h1 className="text-3xl md:text-4xl font-serif font-semibold mb-8">
              Privacy Policy
            </h1>

            <p className="text-muted-foreground mb-8">
              Last updated: 24 December 2026
            </p>

            <div className="prose prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">1. Introduction</h2>
                <p className="text-muted-foreground leading-relaxed">
                  AIVized is the trading name of a sole proprietorship based in Pakistan. We provide AI systems, business automation, SEO and GEO, digital marketing, web development, desktop software development, and UGC AI video services to businesses in the UAE and elsewhere. This Privacy Policy explains what personal information we collect through this website and during client engagements, how we use it, and the choices available to you. We handle personal data in line with applicable laws and aim to meet international standards, including the UAE Personal Data Protection Law (PDPL) where it applies.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">2. Information We Collect</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We collect information in the following ways:
                </p>
                <h3 className="text-xl font-semibold mb-3 mt-6">Information You Provide Directly:</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Contact form details: your name, email address, chosen subject, and message</li>
                  <li>AI Launchpad 2027 registration details: your name, email address, WhatsApp number, learning level, primary technical skill, institute or learning platform, city, country, optional profile links, optional product idea, referral source, optional profile photo, registration type (solo or team), team name and teammate names if you register as a team, and confirmation that you accept the program rules</li>
                  <li>Business information you share when discussing or scoping a project (for example your website, services, FAQs, and system requirements)</li>
                  <li>Communications and correspondence with our team</li>
                  <li>Feedback and survey responses you choose to provide</li>
                </ul>
                <h3 className="text-xl font-semibold mb-3 mt-6">Information Collected Automatically:</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Essential server logs, including IP address, browser type, operating system, and pages requested</li>
                  <li>Usage and analytics data, but only if you accept analytics cookies in our cookie banner</li>
                  <li>Error and performance logs needed to keep the website secure and reliable</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  This website does not offer user accounts or online checkout, and we do not collect payment card details through it. Registering for AI Launchpad 2027 does not create a user account, and registration details are handled through email delivery rather than a website database.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">3. Legal Basis for Processing</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We process personal data on the following grounds:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li><strong>Contract:</strong> Processing needed to respond to your enquiry, prepare a proposal, or deliver services under an agreement</li>
                  <li><strong>Legitimate Interests:</strong> Processing needed to operate and secure our website, improve our services, and prevent fraud or abuse</li>
                  <li><strong>Legal Obligation:</strong> Processing needed to comply with applicable laws and accounting requirements</li>
                  <li><strong>Consent:</strong> Where you have given consent, for example for analytics or marketing cookies and marketing communications</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">4. How We Use Your Information</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Respond to contact form submissions and enquiries</li>
                  <li>Process AI Launchpad 2027 registrations, generate participant cards, send confirmation emails, and notify the AIVIZED team</li>
                  <li>Share AI Launchpad 2027 updates, resources, and related community announcements with registered participants</li>
                  <li>Scope, deliver, maintain, and support client projects</li>
                  <li>Send project updates, invoices, and administrative messages</li>
                  <li>Operate, secure, and improve this website and our services</li>
                  <li>Measure website performance where analytics consent has been given</li>
                  <li>Send marketing communications only where permitted by law or with your consent</li>
                  <li>Detect, investigate, and prevent abuse or fraudulent activity</li>
                  <li>Comply with legal and accounting obligations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">5. Data Sharing and Disclosure</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We do not sell your personal information. We may share it with:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li><strong>Service Providers:</strong> Providers that help us run this website and communicate with you, such as hosting, content delivery, email delivery, spam protection, and analytics providers. Analytics and chat tools are loaded only after you accept the relevant cookies. For AI Launchpad registrations, your details and participant card attachments are sent through our email delivery provider (Resend) and delivered to the AIVIZED team inbox so we can respond to your registration.</li>
                  <li><strong>Project Delivery Partners:</strong> Contractors or technology providers engaged to deliver work under a client agreement, where needed and subject to confidentiality obligations.</li>
                  <li><strong>Professional Advisers:</strong> Accountants, lawyers, or auditors where necessary.</li>
                  <li><strong>Legal Requirements:</strong> When required by law, court order, or a competent authority.</li>
                  <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets, subject to appropriate safeguards.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">6. International Data Transfers</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Your data may be transferred to and processed in countries outside your country of residence, including Pakistan, where AIVized is based, and countries where our service providers operate. When we transfer data internationally, we use appropriate safeguards such as contractual protections and take reasonable steps to ensure an adequate level of protection.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">7. Data Security</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We implement appropriate technical and organisational measures to protect your personal information:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Encryption of data in transit (TLS/SSL)</li>
                  <li>Access-controlled accounts and infrastructure</li>
                  <li>Reasonable security reviews and monitoring</li>
                  <li>Privacy and security expectations for our team and contractors</li>
                  <li>Procedures for responding to security incidents</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  No method of transmission over the Internet is completely secure, so we cannot guarantee absolute security.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">8. Your Rights</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Depending on your location, you may have the following rights regarding your personal data:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li><strong>Right of Access:</strong> Request a copy of your personal data</li>
                  <li><strong>Right to Rectification:</strong> Request correction of inaccurate data</li>
                  <li><strong>Right to Erasure:</strong> Request deletion of your personal data, subject to legal or contractual retention obligations</li>
                  <li><strong>Right to Restrict Processing:</strong> Request limitation of how we use your data</li>
                  <li><strong>Right to Data Portability:</strong> Receive your data in a structured, machine-readable format where applicable</li>
                  <li><strong>Right to Object:</strong> Object to processing based on legitimate interests or for direct marketing</li>
                  <li><strong>Right to Withdraw Consent:</strong> Withdraw consent at any time where processing is based on consent</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  To exercise your rights, contact us at info@aivized.com. We will respond within a reasonable period, normally no later than 30 days. You may also have the right to complain to your local data protection authority.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">9. Cookies and Tracking Technologies</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We use cookies and similar technologies as follows:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li><strong>Essential Storage:</strong> Needed for core website functionality and to remember your cookie choice</li>
                  <li><strong>Analytics Cookies:</strong> Loaded only after you accept cookies, to help us understand how visitors use the website</li>
                  <li><strong>Marketing and Chat Tools:</strong> Loaded only after you accept cookies where these tools are enabled</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  If you reject non-essential cookies, analytics and chat scripts are not loaded. You can change your choice at any time using the cookie settings link in the footer or by clearing site data in your browser.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">10. Data Retention</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We retain personal information only for as long as necessary to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Respond to enquiries and maintain business records</li>
                  <li>Deliver and support agreed services</li>
                  <li>Comply with legal, accounting, or reporting requirements</li>
                  <li>Resolve disputes and enforce our agreements</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Generally, contact form enquiries are retained for up to 24 months unless they become a client record. AI Launchpad registration details are retained for as long as needed to administer the initiative, respond to related requests, and send program updates; you can ask us to delete them by emailing aivized.com@gmail.com. Project and billing records are retained for the period required by law or our agreement. Analytics data is retained according to the settings of the analytics provider we use.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">11. Children&apos;s Privacy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our services are intended for businesses and individuals aged 18 or over. We do not knowingly collect personal information from children. If we become aware that we have collected data from a child, we will take steps to delete it promptly.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">12. Changes to This Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may update this Privacy Policy from time to time. We will post the revised version on this page with an updated date. For significant changes that affect active clients, we will provide reasonable notice by email. We encourage you to review this policy periodically.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">13. Contact Us</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have questions about this Privacy Policy, wish to exercise your rights, or have concerns about our data practices, please contact us:
                </p>
                <p className="text-muted-foreground mt-4">
                  <strong>AIVized</strong><br />
                  <strong>Privacy Enquiries:</strong> info@aivized.com<br />
                  <strong>General Enquiries:</strong> info@aivized.com<br />
                  <strong>AI Launchpad 2027:</strong> aivized.com@gmail.com<br />
                  <strong>Location:</strong> Pakistan
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-semibold mb-4">14. Third-Party Processors</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We use reputable third-party providers for website hosting, content delivery, email delivery, and optional analytics. These providers process data on our behalf or under their own privacy policies and are used only as needed to operate the website and our services. Where we use an analytics or chat provider, its scripts are blocked until you accept cookies.
                </p>
              </section>

              <section className="bg-muted/30 border border-border rounded-lg p-6 mt-12">
                <h2 className="text-2xl font-serif font-semibold mb-4">Related Pages</h2>
                <p className="text-muted-foreground mb-4">
                  Learn more about the Launchpad and AIVIZED:
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold mb-2">Launchpad</h3>
                    <ul className="space-y-2 text-sm">
                      <li>
                        <Link href="/launchpad" className="text-primary hover:underline">AI Launchpad 2027</Link>
                      </li>
                      <li>
                        <Link href="/launchpad#register" className="text-primary hover:underline">Register for Free</Link>
                      </li>
                      <li>
                        <Link href="/launchpad#faq" className="text-primary hover:underline">Launchpad FAQ</Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">AIVIZED</h3>
                    <ul className="space-y-2 text-sm">
                      <li>
                        <a href="https://www.aivized.com" className="text-primary hover:underline">AIVIZED Website</a>
                      </li>
                      <li>
                        <a href="https://www.aivized.com/privacy-policy" className="text-primary hover:underline">Full Privacy Policy</a>
                      </li>
                      <li>
                        <a href="mailto:aivized.com@gmail.com" className="text-primary hover:underline">Email the Team</a>
                      </li>
                    </ul>
                  </div>
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
