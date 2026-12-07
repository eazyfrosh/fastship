import { MarketingPage } from "@/components/marketing-page";
import { ContactForm } from "@/components/contact-form";

export default function Contact(){
  const supportEmail=process.env.NEXT_PUBLIC_SUPPORT_EMAIL??"support@fastship.example";
  const supportPhone=process.env.NEXT_PUBLIC_SUPPORT_PHONE??"+1 (800) 327-8744";
  return <MarketingPage eyebrow="Private client services" title="Let’s design your next delivery" intro="Tell us what you are moving and where it needs to go. Our team will shape a clear, accountable logistics plan for your route."><div className="contact-layout"><div className="card form-section contact-card"><ContactForm/></div><aside className="contact-aside"><span className="eyebrow">FastShip United States</span><h2>Thoughtful logistics begin with a precise brief.</h2><p>Share your timing, route, shipment profile, and handling expectations. Requests are securely stored in Firebase for review by our operations team.</p><dl><div><dt>Email</dt><dd><a href={`mailto:${supportEmail}`}>{supportEmail}</a></dd></div><div><dt>Phone</dt><dd><a href={`tel:${supportPhone.replace(/[^+\d]/g,"")}`}>{supportPhone}</a></dd></div><div><dt>Service region</dt><dd>United States</dd></div></dl></aside></div></MarketingPage>
}
