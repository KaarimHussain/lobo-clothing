'use client';
import { useState } from 'react';
import Link from 'next/link';
import { catalog, money } from './catalog';
import { ArrowIcon, Badges, ClockIcon, Price, ReturnIcon, SwapImage, TruckIcon } from './site';

const jackets = catalog.filter(p => p.type === 'Varsity Jackets');

const ticker = ['Leaders of bold outfits', 'Varsity jackets now in stock', 'Cash on delivery across Pakistan', 'Hassle-free returns & exchanges', 'Free shipping above Rs 5,000'];

const delay = (i: number) => ({ '--i': i }) as React.CSSProperties;

export default function Home() {
  const [tab, setTab] = useState<'men' | 'women'>('men');
  const range = catalog.filter(p => p.category === tab || p.category === 'unisex').slice(0, 8);

  return <>
    <section className="hero" aria-label="LOBO Clothing">
      <div className="hero-media"><img src="/images/hero.jpg" alt="Four young men wearing LOBO varsity jackets in black, chocolate brown and forest green" width={1672} height={941} fetchPriority="high" /></div>
      <div className="hero-copy">
        <h1><span className="line"><span>Wear your</span></span><span className="line"><span>confidence.</span></span></h1>
        <p>Everyday fashion made<br />to match your lifestyle.</p>
        <div className="hero-actions">
          <Link className="button" href="/search?c=jackets">Shop the varsity drop</Link>
          <Link className="button button-ghost" href="/search">Explore all</Link>
        </div>
      </div>
    </section>

    <section className="drop" aria-labelledby="drop-title">
      <div className="drop-head" data-reveal>
        <p className="eyebrow">New drop · In stock now</p>
        <h2 id="drop-title">The Varsity Collection</h2>
        <p>Three bold colourways. Cream sleeves, striped trims and the LOBO wolf on the chest — now <s>{money(2500)}</s> <strong>{money(1999)}</strong>.</p>
      </div>
      <div className="drop-grid">
        {jackets.map((p, i) => (
          <Link className="drop-card" href={`/product/${p.id}`} key={p.id} data-reveal style={delay(i)}>
            <div className="media swap"><SwapImage src={p.images[2].src} hover={p.images[0].src} alt={`Model wearing the ${p.name}`} /></div>
            <div className="drop-meta">
              <span>{p.color.split(' / ')[0]}</span>
              <Price product={p} />
            </div>
          </Link>
        ))}
      </div>
      <div className="drop-cta" data-reveal><Link className="button button-light" href="/search?c=jackets">Shop varsity jackets <ArrowIcon /></Link></div>
    </section>

    <section className="collections" aria-label="Collections">
      {[
        { name: 'Men', image: '/images/collection-men.jpg', copy: 'Varsity jackets, hoodies & trousers', href: '/search?c=men' },
        { name: 'Women', image: '/images/collection-women.jpg', copy: 'Wide-leg jeans, hoodies & track pants', href: '/search?c=women' },
      ].map((c, i) => (
        <Link className="image-card collection-card" href={c.href} key={c.name} data-reveal style={delay(i)}>
          <div className="media"><img src={c.image} alt="" width={1448} height={1086} loading="lazy" /></div>
          <div className="card-copy">
            <small>New winter range 2026–27</small>
            <h2>{c.name}&apos;s Winter</h2>
            <p>{c.copy}</p>
            <span className="pill">Shop {c.name.toLowerCase()}</span>
          </div>
        </Link>
      ))}
    </section>

    <section id="winter" className="section winter" aria-labelledby="winter-title">
      <div className="section-head" data-reveal>
        <h2 id="winter-title">New Winter Range 2026–27</h2>
        <p>Varsity jackets and flame-print trousers for him, wide-leg jeans for her, and unisex hoodies and track pants for both.</p>
      </div>
      <div className="tabs" role="tablist" aria-label="Collection" data-reveal>
        {(['men', 'women'] as const).map(t => (
          <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>
            {t === 'men' ? 'Men’s New Winter' : 'Women’s New Winter'}
          </button>
        ))}
      </div>
      <div className="tab-panel" key={tab} role="tabpanel">
        {range.length ? (
          <div className="product-grid">
            {range.map((p, i) => (
              <article className="product-card" key={p.id} data-reveal style={delay(i % 4)}>
                <Link href={`/product/${p.id}`}>
                  <div className="media swap">
                    <SwapImage src={p.images[0].src} hover={p.images[1]?.src} alt={p.name} />
                    <Badges product={p} />
                  </div>
                  <h3>{p.name}</h3>
                </Link>
                <p><Price product={p} /></p>
                <span className="swatch" style={{ background: p.swatch }} title={p.color} />
              </article>
            ))}
          </div>
        ) : (
          <div className="coming-soon">
            <p className="eyebrow">Coming soon</p>
            <h3>Women’s denim is on its way.</h3>
            <p>Wide-leg and cargo jeans are landing soon. Check back for the drop.</p>
          </div>
        )}
      </div>
      <Link className="button" href={`/search?c=${tab}`}>View all</Link>
    </section>

    <div className="ticker" role="marquee" aria-label={ticker.join(', ')}>
      <div className="ticker-track" aria-hidden="true">
        {[0, 1].map(k => <div className="ticker-group" key={k}>{ticker.map(t => <span key={t}>{t}<i>★</i></span>)}</div>)}
      </div>
    </div>

    <section className="section about" id="about" aria-labelledby="about-title">
      <p className="intro" data-reveal>LOBO Clothing: premium men&apos;s fashion featuring bold varsity jackets and everyday essentials. Modern designs, quality craftsmanship and everyday comfort at affordable prices across Pakistan.</p>
      <div className="about-logo" data-reveal><img src="/brand/lobo-logo-black.png" alt="LOBO Clothing" width={1247} height={454} /></div>
      <div className="about-content">
        <div className="about-media media" data-reveal><img src="/images/about-man.jpg" alt="A man in a blue LOBO T-shirt and black trousers stretching outdoors" width={475} height={845} loading="lazy" /></div>
        <div className="about-text" data-reveal style={delay(1)}>
          <h2 id="about-title">About us</h2>
          <p>LOBO is a Pakistani men&apos;s fashion brand created for those who value style, comfort and individuality. We believe great style starts with confidence, which is why we focus on modern, versatile fashion that fits effortlessly into everyday life.</p>
          <p>Our collection includes bold varsity jackets and everyday essentials, thoughtfully selected to complement your personal style.</p>
          <p>At LOBO, it&apos;s not just about what you wear. It&apos;s about how you carry yourself. <b>Your style. Your LOBO.</b></p>
          <Link className="text-link" href="/search">Explore the collection <ArrowIcon /></Link>
        </div>
      </div>
    </section>

    <section className="benefits" aria-label="Why shop with LOBO">
      {[
        { icon: <TruckIcon />, title: 'Free Shipping', copy: 'On orders above Rs 5,000' },
        { icon: <ReturnIcon />, title: 'Hassle-Free Returns & Exchanges', copy: 'Within 14 days of delivery' },
        { icon: <ClockIcon />, title: 'Fast Delivery', copy: '3 to 4 working days after dispatch' },
      ].map((b, i) => (
        <div key={b.title} data-reveal style={delay(i)}>{b.icon}<h3>{b.title}</h3><p>{b.copy}</p></div>
      ))}
    </section>
  </>;
}
