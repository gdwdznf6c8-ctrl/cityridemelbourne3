import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { LegalLayout, Section } from "@/components/site/LegalLayout";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms and Conditions — CityRide Melbourne" },
      { name: "description", content: "The terms that apply when you book and travel with CityRide Melbourne." },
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
          title="Terms and Conditions"
          intro="These terms govern your use of the CityRide Melbourne website, app and booking services. By making a booking you agree to be bound by them."
          updated="May 2026"
        >
          <Section title="1. About our service">
            <p>CityRide Melbourne operates a taxi booking and dispatch network in greater Melbourne. We connect riders with accredited taxi drivers and vehicle operators. Drivers are independent operators and not employees of CityRide.</p>
          </Section>
          <Section title="2. Bookings">
            <p>You may request a taxi by phone, on our website or in our app. A booking is a request — confirmation is sent once a driver accepts. We will use reasonable endeavours to dispatch a vehicle within the indicated timeframe but cannot guarantee exact arrival times due to traffic, weather and demand.</p>
          </Section>
          <Section title="3. Fares and payment">
            <p>Fares are calculated using the in-vehicle taxi meter in line with rates set by Victorian regulators, plus any tolls, airport fees or booking fees disclosed before you accept the trip. Payment may be made by approved card, mobile wallet or cash where the driver accepts it.</p>
          </Section>
          <Section title="4. Cancellations and no-shows">
            <p>You may cancel a booking at any time before the driver arrives. A cancellation or no-show fee may apply if a driver has been dispatched and you cancel after they arrive at your pickup point or fail to appear within a reasonable wait time.</p>
          </Section>
          <Section title="5. Your responsibilities">
            <ul className="list-disc pl-5 space-y-1">
              <li>Provide accurate pickup and drop-off details.</li>
              <li>Treat drivers, vehicles and other passengers with respect.</li>
              <li>Wear seatbelts and follow lawful directions of the driver.</li>
              <li>Pay any costs to clean the vehicle if you cause damage or excessive soiling.</li>
            </ul>
          </Section>
          <Section title="6. Lost property">
            <p>Items left in a vehicle remain your property and risk. Report lost property to 0447 008 587 as soon as possible. We will help reunite you with the item where we can, but we are not liable for loss of items.</p>
          </Section>
          <Section title="7. Liability">
            <p>To the extent permitted by law, CityRide's liability for any claim arising from your use of our services is limited to re-supplying the booking or refunding the booking fee. Nothing in these terms excludes consumer guarantees you have under the Australian Consumer Law.</p>
          </Section>
          <Section title="8. Intellectual property">
            <p>The CityRide name, logos, app and website content are owned by CityRide Melbourne and may not be used without our written permission.</p>
          </Section>
          <Section title="9. Changes to these terms">
            <p>We may update these terms from time to time. The current version will always be posted on this page; continued use of our services after changes constitutes acceptance of the updated terms.</p>
          </Section>
          <Section title="10. Governing law">
            <p>These terms are governed by the laws of Victoria, Australia.</p>
          </Section>
          <Section title="11. Contact">
            <p>Questions? Email info@cityridemelbourne.com.au or call 0447 008 587.</p>
          </Section>
        </LegalLayout>
      </main>
      <Footer />
    </div>
  );
}
