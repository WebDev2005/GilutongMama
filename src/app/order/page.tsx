import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock3, Heart, MessageCircle } from "lucide-react";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "Online Ordering Coming Soon",
  description:
    "Online ordering for GilutongMama is being prepared. Get in touch while we get everything ready.",
};

export default function OrderPage() {
  return (
    <>
      <SiteHeader />
      <main className="order-page">
        <section className="order-content">
          <Link href="/" className="back-link"><ArrowLeft size={16} aria-hidden="true" /> Back to Home</Link>
          <div className="order-card">
            <span className="order-icon"><Clock3 size={29} strokeWidth={1.7} aria-hidden="true" /></span>
            <span className="eyebrow">Good things are cooking</span>
            <h1>Online ordering is <em>coming soon.</em></h1>
            <p>
              We’re getting everything ready so you can enjoy our home-cooked Filipino favorites
              with ease. In the meantime, we’d love to hear from you.
            </p>
            <Link className="button button-primary" href="/#contact">
              <MessageCircle size={17} aria-hidden="true" /> Get in touch <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <div className="order-note"><Heart size={14} fill="currentColor" aria-hidden="true" /> Prepared with love, just for you.</div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
