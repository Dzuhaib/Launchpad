import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const sectionClass = "space-y-4";
const headingClass = "font-sans text-2xl font-semibold tracking-[-0.02em] text-foreground";
const subheadingClass = "font-sans text-lg font-semibold text-foreground";
const textClass = "text-sm leading-relaxed text-muted-foreground md:text-base";
const listClass = "ml-4 list-disc space-y-2 text-sm leading-relaxed text-muted-foreground md:text-base";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content" className="pb-20 pt-32 md:pt-36">
        <div className="container-narrow">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Launchpad
          </Link>

          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              AIVIZED AI Launchpad 2027
            </p>
            <h1 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
              Launchpad Privacy Policy
            </h1>
            <p className="mt-4 text-sm text-muted-foreground">Last updated: 26 December 2026</p>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              This policy explains how the AIVIZED AI Launchpad 2027 team handles personal information
              submitted through the Launchpad website, registration form, and sponsorship enquiry form. It
              applies only to the Launchpad website and program, not to other AIVIZED services or
              aivized.com.
            </p>
          </div>

          <div className="mt-12 max-w-3xl space-y-12">
            <section className={sectionClass}>
              <h2 className={headingClass}>1. Who we are</h2>
              <p className={textClass}>
                AIVIZED AI Launchpad 2027 (&ldquo;Launchpad&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or
                &ldquo;our&rdquo;) is a free online initiative operated by AIVIZED, a sole proprietorship
                based in Pakistan. For questions about this policy or your information, contact the
                Launchpad team at{" "}
                <a
                  href="mailto:aivized.com@gmail.com"
                  className="font-medium text-primary underline underline-offset-2"
                >
                  aivized.com@gmail.com
                </a>
                .
              </p>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>2. Information we collect</h2>
              <h3 className={subheadingClass}>Participant registration</h3>
              <p className={textClass}>
                When you register for the Launchpad, we collect the details you submit:
              </p>
              <ul className={listClass}>
                <li>
                  Registration type (solo or team), your full name, email address, WhatsApp number, city,
                  and country.
                </li>
                <li>
                  Your learning level, primary technical skill, industry or category, any real-world
                  problem or criteria you provide for Open Innovation, institute or learning platform,
                  and why you want to join.
                </li>
                <li>
                  Optional details such as your startup idea, GitHub, LinkedIn, or portfolio links, how
                  you heard about us, and a profile photo.
                </li>
                <li>
                  For team registrations, the team name and teammate names you provide. Only the team
                  owner receives a participant card.
                </li>
                <li>Your confirmation that you accept the program rules and this privacy policy.</li>
              </ul>

              <h3 className={subheadingClass}>Sponsorship enquiries</h3>
              <p className={textClass}>
                When you submit a sponsorship enquiry, we collect your name, work email, organization,
                role, website, sponsorship interest and tier, message, and confirmation that we may
                contact you.
              </p>

              <h3 className={subheadingClass}>Technical and security information</h3>
              <ul className={listClass}>
                <li>
                  Server logs that may include your IP address, browser and device information, requested
                  pages, and timestamps.
                </li>
                <li>
                  Short-lived rate-limit counters and duplicate-submission locks used to prevent spam and
                  accidental repeat submissions.
                </li>
                <li>
                  Spam-protection signals from Cloudflare Turnstile if verification is enabled on the
                  forms.
                </li>
              </ul>
              <p className={textClass}>
                The Launchpad is free to join. We do not collect payment card or bank details through this
                website. Sponsorship submissions are enquiries only; no payment is taken through the site.
              </p>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>3. How we use your information</h2>
              <ul className={listClass}>
                <li>Process your Launchpad registration and confirm your spot.</li>
                <li>
                  Generate your participant card (PNG and PDF), create your verification link and QR code,
                  and email your card to you.
                </li>
                <li>
                  Send the Launchpad team a notification so we can administer the program and respond to
                  you.
                </li>
                <li>
                  Respond to sponsorship enquiries and follow up about the tier or support you selected.
                </li>
                <li>
                  Share Launchpad updates, resources, and community announcements with registered
                  participants.
                </li>
                <li>Protect the forms and website from spam, abuse, duplicate submissions, and fraud.</li>
                <li>Maintain, secure, and troubleshoot the Launchpad website.</li>
                <li>Comply with applicable legal and regulatory obligations.</li>
              </ul>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>4. Why we are allowed to use it</h2>
              <p className={textClass}>
                We rely on your consent when you submit a form, upload an optional photo, or agree that we
                may contact you about a sponsorship enquiry. We also process information to take steps you
                request before joining the program, to administer the Launchpad, and for legitimate
                interests such as keeping the website secure and preventing abuse. Where required, we
                process information to comply with the law.
              </p>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>5. Who we share it with</h2>
              <p className={textClass}>
                We do not sell or rent your personal information. We use service providers to run the
                Launchpad website and communications:
              </p>
              <ul className={listClass}>
                <li>
                  <strong className="text-foreground">Hosting:</strong> Vercel hosts and delivers the
                  Launchpad website and serverless functions.
                </li>
                <li>
                  <strong className="text-foreground">Database storage:</strong> If Neon is configured, it
                  stores registration and sponsorship enquiry records so the Launchpad team can review and
                  administer submissions through a password-protected dashboard.
                </li>
                <li>
                  <strong className="text-foreground">Email delivery:</strong> Resend sends participant
                  confirmation emails, admin registration notifications, and sponsorship emails. Your
                  registration details and card attachments are delivered to the Launchpad team inbox.
                </li>
                <li>
                  <strong className="text-foreground">Spam protection:</strong> Cloudflare Turnstile, when
                  enabled, processes verification signals to protect the forms.
                </li>
                <li>
                  <strong className="text-foreground">Short links:</strong> TinyURL receives your
                  verification link so it can create a shortened URL for your participant card and QR
                  code. The link contains your participant ID and signed verification token.
                </li>
                <li>
                  <strong className="text-foreground">Shared cache and rate limiting:</strong> If Upstash
                  Redis or Vercel KV is configured, it stores short-lived rate-limit counters, a
                  duplicate-submission lock for your email address (about two minutes), cached short
                  links (up to 24 hours), and an anonymous participant-capacity counter. No registration
                  profiles are stored there.
                </li>
                <li>
                  <strong className="text-foreground">Legal and safety:</strong> We may disclose
                  information when required by law, court order, or a competent authority, or when needed
                  to protect the rights, safety, or security of the Launchpad or its participants.
                </li>
              </ul>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>6. International transfers</h2>
              <p className={textClass}>
                The Launchpad team is based in Pakistan, and our service providers may process information
                in other countries. Where information is transferred internationally, we take reasonable
                steps to use appropriate safeguards and reputable providers.
              </p>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>7. How long we keep it</h2>
              <ul className={listClass}>
                <li>
                  Registration and sponsorship correspondence is kept for as long as needed to administer
                  the Launchpad, respond to your requests, and share program updates. You can ask us to
                  delete your information sooner.
                </li>
                <li>
                  Rate-limit counters last about 10 minutes, duplicate-submission locks about 2 minutes,
                  and cached short links up to 24 hours.
                </li>
                <li>
                  Session storage in your browser holds your registration result and card preview so you
                  can view or download your card during that browser tab session. It is removed when you
                  reset the form or close the tab.
                </li>
              </ul>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>8. How we protect it</h2>
              <p className={textClass}>
                We use encrypted connections (HTTPS/TLS), access controls for our team accounts, signed
                verification links, rate limiting, duplicate-submission protection, and file-type and
                image validation for uploaded photos. No website or email transmission is completely
                secure, so we cannot guarantee absolute security.
              </p>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>9. Your choices and rights</h2>
              <p className={textClass}>
                Depending on where you live, you may be able to ask for access to your information,
                correction of inaccurate details, deletion, restriction of processing, a portable copy, or
                an objection to processing. You can withdraw consent at any time, for example by asking
                us to stop sending program updates. Contact{" "}
                <a
                  href="mailto:aivized.com@gmail.com"
                  className="font-medium text-primary underline underline-offset-2"
                >
                  aivized.com@gmail.com
                </a>{" "}
                to make a request. We aim to respond within a reasonable period, normally no later than 30
                days. You may also have the right to complain to your local data protection authority.
              </p>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>10. Cookies and browser storage</h2>
              <p className={textClass}>
                The Launchpad website does not use advertising or analytics cookies. If Cloudflare
                Turnstile is enabled, it may set necessary security cookies to verify form submissions.
                The admin dashboard uses one strictly necessary signed session cookie, only for authorised
                team members, to keep them signed in for up to 12 hours.
              </p>
              <p className={textClass}>
                We use browser session storage to remember your registration confirmation and participant
                card within the current tab, so you do not need to regenerate it to download it. This
                storage is cleared when you close the tab or reset the form. We may also use strictly
                necessary technical storage for site security and rate limiting.
              </p>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>11. Children&apos;s privacy</h2>
              <p className={textClass}>
                The Launchpad is intended for emerging developers. If you are under 18, please only
                register with a parent or guardian&apos;s permission. We do not knowingly collect personal
                information from children without appropriate consent. If you believe a child has shared
                information with us, contact us and we will take steps to delete it.
              </p>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>12. Changes to this policy</h2>
              <p className={textClass}>
                We may update this Launchpad Privacy Policy as the program or website changes. We will
                post the revised version on this page with a new &ldquo;Last updated&rdquo; date. For
                significant changes, we may also notify registered participants by email.
              </p>
            </section>

            <section className={sectionClass}>
              <h2 className={headingClass}>13. Contact us</h2>
              <p className={textClass}>
                For privacy questions, requests, or concerns about the Launchpad, email{" "}
                <a
                  href="mailto:aivized.com@gmail.com"
                  className="font-medium text-primary underline underline-offset-2"
                >
                  aivized.com@gmail.com
                </a>
                .
              </p>
            </section>

            <section className="rounded-xl border border-border/80 bg-muted/30 p-6">
              <h2 className={headingClass}>Launchpad links</h2>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <Link href="/" className="text-primary hover:underline">
                    AI Launchpad 2027
                  </Link>
                </li>
                <li>
                  <Link href="/#register" className="text-primary hover:underline">
                    Register for free
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="text-primary hover:underline">
                    Launchpad FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/sponsor" className="text-primary hover:underline">
                    Sponsor the Launchpad
                  </Link>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
