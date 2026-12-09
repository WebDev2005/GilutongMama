"use client";

import Link from "next/link";
import { useState } from "react";
import { Heart, Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "/#home" },
  { label: "Our Menu", href: "/#menu" },
  { label: "About Us", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner section-wrap">
        <Link className="brand" href="/#home" aria-label="GilutongMama home" onClick={() => setIsOpen(false)}>
          <span className="brand-mark" aria-hidden="true"><Heart size={17} fill="currentColor" /></span>
          <span className="brand-word">Gilutong<span>Mama</span><small>LUTONG BAHAY, LASANG PAMILYA</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => <Link href={link.href} key={link.label}>{link.label}</Link>)}
        </nav>
        <Link className="header-order button button-primary" href="/order">Order Now <span aria-hidden="true">↗</span></Link>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      <nav
        className={`mobile-nav${isOpen ? " mobile-nav-open" : ""}`}
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
      >
        {links.map((link) => (
          <Link href={link.href} key={link.label} onClick={() => setIsOpen(false)} tabIndex={isOpen ? 0 : -1}>
            {link.label}
          </Link>
        ))}
        <Link href="/order" className="mobile-order-link" onClick={() => setIsOpen(false)} tabIndex={isOpen ? 0 : -1}>
          Order Now <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </header>
  );
}
