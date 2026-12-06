import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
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
  [Building2, "Manufacturing"],
  [HeartHandshake, "Healthcare"],
  [Store, "Commerce"],
  [Globe2, "Exporters"],
  [UsersRound, "Growing teams"],
] as const;

const audiences = [
  {
    icon: ShoppingBag,
    title: "E-commerce",
    copy: "Fast, trackable delivery experiences that help online stores keep customers informed from checkout to doorstep.",
  },
  {
    icon: UsersRound,
    title: "Social sellers",
    copy: "A flexible delivery network for creators and merchants selling through Instagram, WhatsApp, and online storefronts.",
  },
  {
    icon: Building2,
    title: "Corporate",
    copy: "Structured logistics support for recurring dispatches, document movement, inventory transfers, and business deliveries.",
  },
] as const;

const faqs = [
  ["How do I send a package with FastShip?", "Choose Ship Now or contact our team with your pickup point, destination, parcel type, and preferred delivery speed."],
  ["Which locations does FastShip cover?", "FastShip is designed for nationwide delivery, with international forwarding options presented after route confirmation."],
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
              <span className="home-kicker">A connected delivery network</span>
              <h1>
                Delivering the future of logistics with <em>speed and precision</em>
              </h1>
              <p>
                Modern delivery solutions for people, growing businesses, and
                corporate teams—backed by transparent tracking from pickup to handoff.
              </p>
              <div className="home-hero-actions">
                <Link href="/track-shipment" className="home-button home-button-red">
                  Ship with FastShip <ArrowRight size={16} />
                </Link>
                <Link href="/services" className="home-text-link">
                  Explore services <ArrowRight size={15} />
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
                <CircleCheckBig size={16} /> Live milestones
              </span>
              <span className="home-visual-badge home-visual-badge-two">
                <MapPin size={16} /> Nationwide reach
              </span>
            </div>
          </div>
        </section>

        <section className="home-trust">
          <div className="container">
            <p>Built to support businesses of every size</p>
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
            <span>Stay updated</span>
            <h2>Track your shipment</h2>
            <p>Follow every milestone from pickup to final delivery.</p>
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
              <span>What we move</span>
              <h2><em>FastShip</em> logistics products</h2>
              <p>Reliable services for personal deliveries, business operations, and international movement.</p>
            </div>

            <div className="home-product-grid">
              <article className="home-product-copy home-product-domestic">
                <span className="home-product-icon"><Truck size={22} /></span>
                <h3>Domestic shipping</h3>
                <p>
                  Send documents, parcels, and business inventory nationwide with
                  service options designed around distance, urgency, and package type.
                </p>
                <Link href="/services">See delivery options <ArrowRight size={15} /></Link>
              </article>

              <article className="home-product-card home-product-lastmile">
                <div>
                  <span>Doorstep service</span>
                  <h3>Last-mile delivery</h3>
                  <p>Reliable final handoffs with visible status updates at every step.</p>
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
                  <span>Priority movement</span>
                  <h3>FastShip Express</h3>
                  <p>Quicker handling for time-sensitive parcels and documents.</p>
                </div>
              </article>

              <article className="home-product-card home-product-worldwide">
                <span>Beyond borders</span>
                <h3>Export to global destinations</h3>
                <p>
                  Route international parcels through a coordinated forwarding process
                  with documented milestones and destination support.
                </p>
                <div className="home-globe" aria-hidden="true">
                  <Globe2 />
                </div>
              </article>

              <article className="home-product-copy home-product-import">
                <span className="home-product-icon"><Plane size={22} /></span>
                <h3>International imports</h3>
                <p>
                  Coordinate inbound packages and commercial items with a clear path
                  from international origin to local delivery.
                </p>
                <Link href="/contact" className="home-button home-button-red">
                  Talk to our team
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="home-audiences">
          <div className="container">
            <div className="home-dark-heading">
              <span>Built for business</span>
              <h2>Businesses that thrive with <em>FastShip</em></h2>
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
                <span>Delivery in your pocket</span>
                <h2>Manage FastShip on the go</h2>
                <p>Track shipments, review milestones, and keep delivery details close wherever work takes you.</p>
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
              <article><Globe2 /><strong>Nationwide</strong><span>Coverage planning</span></article>
              <article><ShieldCheck /><strong>Protected</strong><span>Customer lookups</span></article>
              <article><PackageCheck /><strong>Visible</strong><span>Delivery milestones</span></article>
              <article><HeartHandshake /><strong>Supported</strong><span>Business operations</span></article>
            </div>
          </div>
        </section>

        <section className="home-promise">
          <div className="container home-promise-grid">
            <div>
              <span>Our service promise</span>
              <h2>A delivery experience built around <em>clarity</em></h2>
              <p>
                Every FastShip journey is designed to answer the questions that matter:
                where the parcel is, what happened next, and when to expect delivery.
              </p>
            </div>
            <blockquote>
              <Quote size={34} />
              <p>Clear updates, accountable handling, and a dependable final handoff—without the logistics guesswork.</p>
              <footer>What FastShip is designed to deliver</footer>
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
                    <span>{String(index + 1).padStart(2, "0")}</span>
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
