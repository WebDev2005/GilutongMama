import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Clock3,
  Heart,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Utensils,
} from "lucide-react";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

const dishes = [
  {
    name: "Chicken Adobo",
    description: "Tender chicken simmered in a savory blend of soy, vinegar, garlic, and pepper.",
    price: "₱180",
    image: "chicken-adobo.jpg",
    alt: "A comforting, savory chicken dish served with rice",
    tag: "A family favorite",
  },
  {
    name: "Pork Menudo",
    description: "A hearty tomato-based stew with pork, potatoes, carrots, and a little sweetness.",
    price: "₱190",
    image: "pork-menudo.jpg",
    alt: "A hearty homemade stew with vegetables",
    tag: "Slow-simmered",
  },
  {
    name: "Pancit Bihon",
    description: "Light rice noodles tossed with fresh vegetables and savory seasonings.",
    price: "₱160",
    image: "pancit-bihon.jpg",
    alt: "A colorful plate of stir-fried noodles and vegetables",
    tag: "Made for sharing",
  },
  {
    name: "Lumpiang Shanghai",
    description: "Golden, crispy spring rolls with a deliciously seasoned filling.",
    price: "₱150",
    image: "lumpiang-shanghai.jpg",
    alt: "Golden crispy spring rolls ready to share",
    tag: "Crispy favorite",
  },
  {
    name: "Beef Kare-Kare",
    description: "Slow-cooked beef in a rich, comforting peanut sauce, served family-style.",
    price: "₱240",
    image: "beef-kare-kare.jpg",
    alt: "A warm, rich Filipino-style stew with vegetables",
    tag: "Comfort in a bowl",
  },
  {
    name: "Sinigang na Baboy",
    description: "A bright and comforting pork soup with vegetables and a tamarind tang.",
    price: "₱210",
    image: "sinigang.jpg",
    alt: "A steaming bowl of homemade soup with fresh vegetables",
    tag: "Warm & tangy",
  },
];

const reasons = [
  {
    icon: Utensils,
    title: "Lutong-bahay goodness",
    description: "The familiar Filipino flavors that make any meal feel like home.",
  },
  {
    icon: Leaf,
    title: "Freshly prepared",
    description: "Made with care and served fresh, just the way a family meal should be.",
  },
  {
    icon: Heart,
    title: "Made with love",
    description: "Every recipe carries a little extra warmth and a lot of heart.",
  },
  {
    icon: Sparkles,
    title: "For every gathering",
    description: "A lovely addition to family celebrations or your everyday table.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              A little taste of home
            </span>
            <h1>
              Lutong Bahay,
              <br />
              <span>Lasang Pamilya.</span>
            </h1>
            <p className="hero-description">
              Enjoy delicious Filipino home-cooked meals, lovingly prepared and served fresh for
              you.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="#menu">
                View Our Menu <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link className="button button-outline" href="/order">
                Order Now
              </Link>
            </div>
            <div className="hero-note">
              <span className="hero-note-icon">
                <Heart size={16} fill="currentColor" aria-hidden="true" />
              </span>
              <span>From our family kitchen to your table</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <Image
                src="/images/hero-meal.jpg"
                alt="A colorful, freshly prepared meal set out to share"
                fill
                priority
                sizes="(max-width: 760px) 90vw, 48vw"
                className="hero-image"
              />
            </div>
            <div className="hero-sticker" aria-label="Homemade with love">
              <Heart size={19} fill="currentColor" aria-hidden="true" />
              <span>Homemade<br />with love</span>
            </div>
            <div className="hero-caption">
              <span className="caption-mark" aria-hidden="true">“</span>
              <p>Good food brings everyone a little closer.</p>
            </div>
            <span className="hero-sunburst" aria-hidden="true">✳</span>
          </div>
          <a className="scroll-cue" href="#menu" aria-label="Scroll to our menu">
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </section>

        <section className="menu-section section-wrap" id="menu">
          <SectionHeading
            eyebrow="A seat at our table"
            title="A few family favorites"
            description="From a weekday comfort meal to a table full of loved ones, there’s something here for everyone."
          />
          <p className="sample-notice">
            <Sparkles size={15} aria-hidden="true" />
            Sample menu and prices only — selections and prices can be updated.
          </p>
          <div className="menu-grid">
            {dishes.map((dish) => (
              <article className="menu-card" key={dish.name}>
                <div className="menu-card-image">
                  <Image
                    src={`/images/${dish.image}`}
                    alt={dish.alt}
                    fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 44vw, 28vw"
                    className="food-image"
                  />
                  <span className="dish-tag">{dish.tag}</span>
                </div>
                <div className="menu-card-content">
                  <div className="dish-title-row">
                    <h3>{dish.name}</h3>
                    <span className="dish-price">{dish.price}</span>
                  </div>
                  <p>{dish.description}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="menu-footnote">
            Have something special in mind? <Link href="#contact">Let’s talk about it <ArrowRight size={14} aria-hidden="true" /></Link>
          </p>
        </section>

        <section className="about-section" id="about">
          <div className="about-inner section-wrap">
            <div className="about-visual">
              <div className="about-photo-main">
                <Image
                  src="/images/about-meal.jpg"
                  alt="A lovingly prepared meal ready to be shared around the table"
                  fill
                  sizes="(max-width: 760px) 90vw, 42vw"
                  className="food-image"
                />
              </div>
              <div className="about-photo-note">
                <Heart size={18} fill="currentColor" aria-hidden="true" />
                <span>Made with a<br />mother’s care</span>
              </div>
              <span className="about-doodle" aria-hidden="true">✳</span>
            </div>
            <div className="about-copy">
              <span className="eyebrow">A story from our kitchen</span>
              <h2>Food tastes better when it feels like <em>home.</em></h2>
              <p>
                The name GilutongMama is inspired by the Filipino expression &quot;Lutong Mama,&quot; which means &quot;Cooked by Mom.&quot;, a family-inspired Filipino food business rooted in the meals we
                love to share. We believe the best dishes bring back memories, invite everyone to
                the table, and make an ordinary day feel a little more special.
              </p>
              <p>
                Every meal is prepared with the warmth and care of a home kitchen, familiar
                flavors, generous heart, and a little love in every serving.
              </p>
              <Link className="text-link" href="#contact">
                Come say hello <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="why-section section-wrap">
          <SectionHeading
            eyebrow="Why it feels like home"
            title="Made for sharing, made with care"
            description="The little things that make every meal feel a bit more special."
          />
          <div className="reason-grid">
            {reasons.map(({ icon: Icon, title, description }, index) => (
              <article className="reason-card" key={title}>
                <span className={`reason-icon reason-icon-${index + 1}`}>
                  <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className="gathering-banner">
            <div className="banner-icon"><Clock3 size={23} aria-hidden="true" /></div>
            <p><strong>A celebration, or just a craving?</strong> There’s always room at the table.</p>
            <Link href="/order" className="button button-light">
              Order Now <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner section-wrap">
            <div className="contact-copy">
              <span className="eyebrow">We’d love to hear from you</span>
              <h2>Let’s make room for one more.</h2>
              <p>
                Questions, family gatherings, or a favorite dish you’re craving? Get in touch —
                we’d be happy to chat.
              </p>
              <a className="button button-primary message-button" href="#contact-details">
                <MessageCircle size={17} aria-hidden="true" /> Message Us
              </a>
            </div>
            <div className="contact-details" id="contact-details">
              <div className="contact-row">
                <span className="contact-icon"><Phone size={18} aria-hidden="true" /></span>
                <span><small>Give us a call</small><strong>Add your mobile number</strong></span>
                <ArrowRight size={16} aria-hidden="true" />
              </div>
              <div className="contact-row">
                <span className="contact-icon"><MessageCircle size={18} aria-hidden="true" /></span>
                <span><small>Find us on Facebook</small><strong>Add your Facebook page</strong></span>
                <ArrowRight size={16} aria-hidden="true" />
              </div>
              <div className="contact-row">
                <span className="contact-icon"><Mail size={18} aria-hidden="true" /></span>
                <span><small>Send us an email</small><strong>Add your email address</strong></span>
                <ArrowRight size={16} aria-hidden="true" />
              </div>
              <div className="contact-row">
                <span className="contact-icon"><MapPin size={18} aria-hidden="true" /></span>
                <span><small>Our kitchen is in</small><strong>Add your business location</strong></span>
                <ArrowRight size={16} aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
