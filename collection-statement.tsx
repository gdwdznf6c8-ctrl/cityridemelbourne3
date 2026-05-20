import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { LegalLayout, Section } from "@/components/site/LegalLayout";

export const Route = createFileRoute("/collection-statement")({
  head: () => ({
    meta: [
      { title: "Collection Statement — CityRide Melbourne" },
      { name: "description", content: "How CityRide Melbourne collects and uses your personal information when you book a taxi." },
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
          title="Collection Statement"
          intro="This statement explains what personal information CityRide Melbourne collects when you book a taxi or use our services, why we collect it, and how it is handled."
          updated="May 2026"
        >
          <Section title="1. Who we are">
            <p>CityRide Melbourne ("CityRide", "we", "us", "our") is a Melbourne-based taxi network operator. This Collection Statement applies whenever you make a booking with us by phone, on our website, in our app, or through one of our partner platforms.</p>
          </Section>
          <Section title="2. What we collect">
            <p>To provide a safe and reliable taxi service we may collect:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>your name, phone number and email address;</li>
              <li>pickup and drop-off addresses, and approximate live location while a trip is active;</li>
              <li>booking history, fare details and payment method tokens;</li>
              <li>any accessibility requirements you tell us about (for example, a wheelchair-accessible vehicle); and</li>
              <li>device, browser and app diagnostic information.</li>
            </ul>
          </Section>
          <Section title="3. Why we collect it">
            <p>We use this information to dispatch a cab to your pickup address, contact you about your booking, process payment, comply with transport regulations, investigate complaints and lost property, and improve our service.</p>
          </Section>
          <Section title="4. Who we share it with">
            <p>We share trip details with the assigned driver and vehicle operator, with payment processors to charge your fare, and with regulators or law-enforcement bodies where required by law. We do not sell your personal information.</p>
          </Section>
          <Section title="5. Your choices">
            <p>You can update your account details at any time, opt out of marketing emails using the unsubscribe link, and request access to or correction of your information by contacting info@cityridemelbourne.com.au.</p>
          </Section>
          <Section title="6. Contact us">
            <p>For privacy questions, write to info@cityridemelbourne.com.au or call 0447 008 587.</p>
          </Section>
        </LegalLayout>
      </main>
      <Footer />
    </div>
  );
}
