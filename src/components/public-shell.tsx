import Link from "next/link";
import {
  ArrowRight,
  CircleUserRound,
  Mail,
  MapPin,
  Menu,
  Phone,
} from "lucide-react";
import { Brand } from "@/components/brand";

export function PublicHeader() {
  return (
    <header className="site-header">
      <div className="announcement-bar">
        <span>Fast, accountable delivery for people and growing businesses</span>
      </div>
      <nav className="container">
        <Brand />
        <div className="site-links">
          <Link href="/about">About us</Link>
          <Link href="/#products">Products</Link>
          <Link href="/services">Services</Link>
          <Link href="/#faq">Resources</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/track-shipment" className="site-quick-link">
            Quick links <ArrowRight size={13} />
          </Link>
          <Link href="/track-shipment" className="btn btn-primary">
            Track shipment
          </Link>
          <Link href="/login" className="site-account-link" aria-label="Admin portal">
            <CircleUserRound size={17} />
          </Link>
        </div>
        <details className="mobile-menu">
          <summary aria-label="Open navigation"><Menu /></summary>
          <div className="mobile-panel">
            <Link href="/">Home</Link>
            <Link href="/about">About us</Link>
            <Link href="/#products">Products</Link>
            <Link href="/services">Services</Link>
            <Link href="/track-shipment">Track shipment</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </details>
      </nav>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-intro">
          <Brand />
          <p>Reliable shipping and logistics solutions you can count on.</p>
          <div className="footer-socials">
            <span aria-label="Instagram">ig</span>
            <span aria-label="LinkedIn">in</span>
          </div>
          <ul className="footer-contact-list">
            <li><MapPin size={15} /> Lagos</li>
            <li><Phone size={15} /> +234 800 3278 7447</li>
            <li><Mail size={15} /> support@fastship.example</li>
          </ul>
        </div>
        <div>
          <h4>Products</h4>
          <Link href="/services">Express delivery</Link>
          <Link href="/services">Last-mile delivery</Link>
          <Link href="/services">Warehousing</Link>
          <Link href="/track-shipment">Track shipment</Link>
        </div>
        <div>
          <h4>International shipping</h4>
          <Link href="/services">Export</Link>
          <Link href="/services">Import</Link>
          <Link href="/services">International shipping</Link>
          <Link href="/contact">Speak to our team</Link>
        </div>
        <div>
          <h4>Company</h4>
          <Link href="/about">About us</Link>
          <Link href="/contact">Locations</Link>
          <Link href="/login">Admin portal</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h4>Resources</h4>
          <Link href="/#faq">Frequently asked questions</Link>
          <Link href="/track-shipment">Track a package</Link>
          <Link href="/contact">Support</Link>
          <Link href="/services">Service guide</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} FastShip Logistics.</span>
        <span>Reliable movement. Clear milestones.</span>
      </div>
    </footer>
  );
}
