import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { LegalLayout, Section } from "@/components/site/LegalLayout";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — CityRide Melbourne" },
      { name: "description", content: "How CityRide Melbourne handles, stores and protects your personal information." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <LegalLayout
          title="Privacy Policy"
          intro="CityRide Melbourne is committed to protecting your privacy. This policy explains how we handle your personal information in line with the Australian Privacy Principles in the Privacy Act 1988 (Cth)."
          updated="May 2026"
        >
          <Section title="1. Information we collect">
            <p>We collect information you give us directly (such as name, contact details, addresses and payment method), information generated when you use our services (booking history, GPS coordinates during a trip, in-app interactions) and limited technical information from your device.</p>
          </Section>
          <Section title="2. How we use your information">
            <p>We use personal information to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>accept, dispatch and complete your taxi bookings;</li>
              <li>process payments and issue receipts;</li>
              <li>communicate trip updates, service changes and, with consent, marketing;</li>
              <li>respond to enquiries, complaints and lost-property requests;</li>
              <li>maintain safety and prevent fraud; and</li>
              <li>meet legal and regulatory obligations.</li>
            </ul>
          </Section>
          <Section title="3. Disclosure">
            <p>We disclose information to drivers and operators delivering your trip, payment providers, IT and cloud service providers acting on our behalf, and government bodies where required by law. Our service providers are contractually required to protect your information.</p>
          </Section>
          <Section title="4. Storage and security">
            <p>Personal information is stored on secure servers located in Australia. We use encryption in transit, access controls and regular security reviews. No system is perfectly secure — please notify us immediately if you suspect unauthorised access to your account.</p>
          </Section>
          <Section title="5. Cookies and analytics">
            <p>Our website and app use cookies and similar technologies to keep you signed in, remember preferences and measure performance. You can control cookies through your browser settings.</p>
          </Section>
          <Section title="6. Access and correction">
            <p>You may request a copy of the personal information we hold about you, or ask us to correct it, by emailing info@cityridemelbourne.com.au. We will respond within a reasonable time.</p>
          </Section>
          <Section title="7. Complaints">
            <p>If you believe we have breached your privacy, please contact our Privacy Officer first. If you are not satisfied with our response, you may lodge a complaint with the Office of the Australian Information Commissioner at oaic.gov.au.</p>
          </Section>
          <Section title="8. Changes">
            <p>We may update this policy from time to time. The latest version will always be available on this page.</p>
          </Section>
        </LegalLayout>
      </main>
      <Footer />
    </div>
  );
}
