import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  CircleCheckBig,
  Globe2,
  HeartHandshake,
  MapPin,
  PackageCheck,
  Plane,
  Quote,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Store,
  Truck,
  UsersRound,
  Zap,
} from "lucide-react";
import { PublicFooter, PublicHeader } from "@/components/public-shell";

const trustBadges = [
  [ShoppingBag, "Retail"],
  [Building2, "Enterprise"],
  [HeartHandshake, "Healthcare"],
  [Store, "E-commerce"],
  [Globe2, "Cross-border"],
  [UsersRound, "Private clients"],
] as const;

const audiences = [
  {
    icon: ShoppingBag,
    title: "Modern commerce",
    copy: "Refined, trackable delivery experiences that keep customers informed from checkout to doorstep.",
  },
  {
    icon: UsersRound,
    title: "Growing brands",
    copy: "A flexible United States delivery network for merchants moving from first orders to repeatable fulfillment.",
  },
  {
    icon: Building2,
    title: "Enterprise",
    copy: "Structured logistics support for recurring dispatches, document movement, inventory transfers, and executive deliveries.",
  },
] as const;

const faqs = [
  ["How do I send a package with FastShip?", "Request a consultation with your United States pickup point, destination, parcel profile, and preferred delivery window."],
  ["Which locations does FastShip cover?", "FastShip is configured for United States routes, with cross-border forwarding options presented after route confirmation."],
  ["How can I track my shipment?", "Enter your tracking, waybill, or manifest number in the tracking form. Registered mobile lookups are protected with OTP verification."],
  ["How long does delivery take?", "Timing depends on the route and service selected. Your shipment record shows its expected delivery date and each movement milestone."],
  ["Can businesses arrange recurring deliveries?", "Yes. Our business workflow supports planned pickups, repeat delivery routes, and clear operational visibility."],
  ["What happens if I need help?", "Contact the FastShip support team with your tracking number so the shipment history can be reviewed quickly."],
] as const;

export function HomeRedesign() {
  return (
    <>
      <PublicHeader />
      <main className="home-page">
        <section className="home-hero">
          <div className="container home-hero-grid">
            <div className="home-hero-copy">
              <span className="home-kicker">United States logistics, redefined</span>
              <h1>
                Precision in motion. <em>Excellence at every mile.</em>
              </h1>
              <p>
                A considered logistics experience for private clients, growing brands,
                and enterprise teams—guided by transparent tracking from collection to final handoff.
              </p>
              <div className="home-hero-actions">
                <Link href="/contact" className="home-button home-button-red">
                  Plan a shipment
                </Link>
                <Link href="/track-shipment" className="home-text-link">
                  Track a shipment
                </Link>
              </div>
            </div>
            <div className="home-hero-visual">
              <div className="home-hero-halo" />
              <Image
                src="/images/fastship-hero-collage-v2.png"
                alt="FastShip courier with delivery truck, van, motorcycle, containers, and cargo aircraft"
                width={1536}
                height={1024}
                priority
                sizes="(max-width: 900px) 100vw, 58vw"
              />
              <span className="home-visual-badge home-visual-badge-one">
                <CircleCheckBig size={16} /> Verified milestones
              </span>
              <span className="home-visual-badge home-visual-badge-two">
                <MapPin size={16} /> United States network
              </span>
            </div>
          </div>
        </section>

        <section className="home-trust">
          <div className="container">
            <p>A composed logistics partner for every kind of movement</p>
            <div className="home-trust-row">
              {trustBadges.map(([Icon, label]) => (
                <span key={label} className="home-trust-badge">
                  <Icon size={24} />
                  <strong>{label}</strong>
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="home-track-banner">
          <Image
            src="/images/fastship-delivery-banner-v2.png"
            alt="FastShip courier delivering a parcel to a customer"
            fill
            sizes="100vw"
            className="home-track-photo"
          />
          <div className="home-track-shade" />
          <div className="container home-track-content">
            <span>Private shipment visibility</span>
            <h2>Track your shipment</h2>
            <p>Follow every verified milestone from collection to final delivery.</p>
            <form action="/track-shipment" method="get" className="home-track-form">
              <label className="sr-only" htmlFor="home-tracking-number">
                Tracking number
              </label>
              <input
                id="home-tracking-number"
                name="tracking"
                placeholder="Enter tracking, waybill, or manifest number"
              />
              <button type="submit">Track now</button>
            </form>
          </div>
        </section>

        <section className="home-products" id="products">
          <div className="container">
            <div className="home-section-heading">
              <span>Our portfolio</span>
              <h2>Logistics, <em>considered.</em></h2>
              <p>Tailored services for private deliveries, business operations, and carefully coordinated cross-border movement.</p>
            </div>

            <div className="home-product-grid">
              <article className="home-product-copy home-product-domestic">
                <span className="home-product-icon"><Truck size={22} /></span>
                <h3>United States shipping</h3>
                <p>
                  Move documents, parcels, and business inventory across the country with
                  service options shaped around distance, timing, and handling requirements.
                </p>
                <Link href="/services">View delivery services</Link>
              </article>

              <article className="home-product-card home-product-lastmile">
                <div>
                  <span>Concierge handoff</span>
                  <h3>White-glove delivery</h3>
                  <p>Thoughtful final-mile handling with visible status updates at every step.</p>
                </div>
                <div className="home-product-photo">
                  <Image
                    src="/images/fastship-delivery-banner-v2.png"
                    alt="Courier completing a last-mile delivery"
                    fill
                    sizes="(max-width: 760px) 90vw, 36vw"
                  />
                </div>
              </article>

              <article className="home-product-card home-product-express">
                <span className="home-product-icon"><Zap size={22} /></span>
                <div>
                  <span>Time-critical movement</span>
                  <h3>Priority Express</h3>
                  <p>Elevated handling for urgent parcels, documents, and executive consignments.</p>
                </div>
              </article>

              <article className="home-product-card home-product-worldwide">
                <span>Coast to coast</span>
                <h3>National route coordination</h3>
                <p>
                  Coordinate long-distance United States shipments through a structured process
                  with documented milestones and destination support.
                </p>
                <div className="home-globe" aria-hidden="true">
                  <Globe2 />
                </div>
              </article>

              <article className="home-product-copy home-product-import">
                <span className="home-product-icon"><Plane size={22} /></span>
                <h3>Cross-border logistics</h3>
                <p>
                  Coordinate inbound and outbound packages with a clear path between
                  international gateways and final United States delivery.
                </p>
                <Link href="/contact" className="home-button home-button-red">
                  Request a consultation
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="home-audiences">
          <div className="container">
            <div className="home-dark-heading">
              <span>Designed for discernment</span>
              <h2>Service that moves at the level of <em>your business.</em></h2>
            </div>
            <div className="home-audience-grid">
              {audiences.map(({ icon: Icon, title, copy }) => (
                <article key={title}>
                  <Icon size={30} />
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="home-app-section">
          <div className="container home-app-grid">
            <article className="home-app-promo">
              <div>
                <span>Your logistics control room</span>
                <h2>Clarity, wherever business moves.</h2>
                <p>Track shipments, review verified milestones, and keep delivery intelligence close wherever work takes you.</p>
                <Link href="/track-shipment" className="home-store-button">
                  <Smartphone size={18} /> Open tracking
                </Link>
              </div>
              <div className="home-phone" aria-label="FastShip mobile dashboard preview">
                <div className="home-phone-notch" />
                <div className="home-phone-brand">FastShip<span>.</span></div>
                <small>Active shipment</small>
                <strong>In transit</strong>
                <div className="home-phone-map"><MapPin size={22} /></div>
                <div className="home-phone-line" />
                <div className="home-phone-line short" />
              </div>
            </article>

            <div className="home-metric-grid">
              <article><Globe2 /><strong>United States</strong><span>Primary service region</span></article>
              <article><ShieldCheck /><strong>Private</strong><span>Protected customer lookups</span></article>
              <article><PackageCheck /><strong>Accountable</strong><span>Verified delivery milestones</span></article>
              <article><HeartHandshake /><strong>Considered</strong><span>Business-first service</span></article>
            </div>
          </div>
        </section>

        <section className="home-promise">
          <div className="container home-promise-grid">
            <div>
              <span>The FastShip standard</span>
              <h2>A delivery experience built around <em>quiet confidence.</em></h2>
              <p>
                Every FastShip journey is designed to answer the questions that matter:
                where the parcel is, what happened next, and when to expect delivery.
              </p>
            </div>
            <blockquote>
              <Quote size={34} />
              <p>Measured communication, accountable handling, and a dependable final handoff—without the logistics guesswork.</p>
              <footer>The standard behind every FastShip movement</footer>
            </blockquote>
            <div className="home-promise-art"><PackageCheck /></div>
          </div>
        </section>

        <section className="home-faq" id="faq">
          <div className="container">
            <div className="home-faq-heading">
              <span>Need to know</span>
              <h2>Frequently asked <em>questions</em></h2>
            </div>
            <div className="home-faq-list">
              {faqs.map(([question, answer], index) => (
                <details key={question} open={index === 0}>
                  <summary>
                    {question}
                    <i>+</i>
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
