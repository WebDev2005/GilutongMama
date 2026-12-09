import Link from "next/link";
import { Heart } from "lucide-react";

const currentYear = new Date().getFullYear();

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main section-wrap">
        <div className="footer-brand">
          <Link className="brand brand-footer" href="/#home">
            <span className="brand-mark" aria-hidden="true"><Heart size={17} fill="currentColor" /></span>
            <span className="brand-word">Gilutong<span>Mama</span><small>LUTONG BAHAY, LASANG PAMILYA</small></span>
          </Link>
          <p>A little taste of home, made with love and shared with family.</p>
        </div>
        <div className="footer-links">
          <h2>Explore</h2>
          <Link href="/#home">Home</Link>
          <Link href="/#menu">Our Menu</Link>
          <Link href="/#about">About Us</Link>
          <Link href="/#contact">Contact</Link>
        </div>
        <div className="footer-links">
          <h2>Say hello</h2>
          <Link href="/#contact">Mobile: add your number</Link>
          <Link href="/#contact">Email: add your email</Link>
          <Link href="/#contact">Facebook: add your page</Link>
        </div>
        <div className="footer-order">
          <span className="eyebrow">Something delicious?</span>
          <p>Online ordering is coming soon.</p>
          <Link className="footer-order-link" href="/order">Find out more <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className="footer-bottom section-wrap">
        <span>© {currentYear} GilutongMama. Made with love.</span>
        <span className="footer-made"><Heart size={13} fill="currentColor" aria-hidden="true" /> Lutong-bahay, lasang pamilya.</span>
      </div>
    </footer>
  );
}
