import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contact & Support | LOBO Clothing',
  description: 'Get help with orders, sizing, delivery and returns. Chat with LOBO Clothing on WhatsApp.',
};

const WHATSAPP = '923113234290';
const chat = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

const topics = [
  { title: 'Order help', copy: 'Place an order, change it or check where it is.', message: 'Hello LOBO, I need help with my order.' },
  { title: 'Size advice', copy: 'Not sure between two sizes? Tell us your height and usual fit.', message: 'Hello LOBO, I need help choosing a size.' },
  { title: 'Returns & exchanges', copy: 'Exchange a size or return an item within 14 days of delivery.', message: 'Hello LOBO, I would like to exchange or return an item.' },
];

const faqs = [
  { q: 'How long does delivery take?', a: 'Orders arrive in 3 to 4 working days after dispatch, anywhere in Pakistan.' },
  { q: 'Do you offer cash on delivery?', a: 'Yes. You can pay in cash when your order arrives, anywhere in Pakistan.' },
  { q: 'How much is shipping?', a: 'Shipping is free on orders above Rs 5,000.' },
  { q: 'Can I exchange or return an item?', a: 'Yes, within 14 days of delivery. Message us on WhatsApp and we will arrange it.' },
  { q: 'How do I choose my size?', a: 'Sizes run from S to XL. If you are unsure, message us your height and usual size on WhatsApp and we will recommend one.' },
];

export default function ContactPage() {
  return (
    <div className="store-shell contact">
      <div className="store-title">
        <p className="eyebrow">Contact &amp; support</p>
        <h1>We’re here to help</h1>
        <span>Questions about an order, sizing, delivery or returns? The fastest way to reach us is WhatsApp.</span>
      </div>

      <div className="contact-hero" data-reveal>
        <div>
          <h2>Chat with LOBO on WhatsApp</h2>
          <p>+92 311 3234290</p>
        </div>
        <a className="contact-whatsapp" href={chat('Hello LOBO, I have a question.')} target="_blank" rel="noopener noreferrer">Start a chat</a>
      </div>

      <div className="contact-ways">
        <a href="tel:+923113234290" data-reveal><span>Call us</span><strong>+92 311 3234290</strong></a>
        <a href="mailto:info@loboclothing.com" data-reveal style={{ '--i': 1 } as React.CSSProperties}><span>Email us</span><strong>info@loboclothing.com</strong></a>
      </div>

      <div className="contact-topics">
        {topics.map((t, i) => (
          <a key={t.title} href={chat(t.message)} target="_blank" rel="noopener noreferrer" data-reveal style={{ '--i': i } as React.CSSProperties}>
            <h3>{t.title}</h3>
            <p>{t.copy}</p>
            <span>Message us →</span>
          </a>
        ))}
      </div>

      <section className="contact-faq" aria-labelledby="faq-title">
        <h2 id="faq-title" data-reveal>Common questions</h2>
        {faqs.map(f => (
          <details key={f.q} data-reveal>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
        <p className="contact-more" data-reveal>Still need help? <Link href="/search?c=men">Browse the shop</Link> or <a href={chat('Hello LOBO, I have a question.')} target="_blank" rel="noopener noreferrer">message us</a>.</p>
      </section>
    </div>
  );
}
