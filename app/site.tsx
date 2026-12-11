'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { catalog, discountPercent, money, type Product } from './catalog';

/* ---------- Local store (cart + favorites) ---------- */

export type CartItem = { id: string; size: string; quantity: number };

const EVENT = 'lobo:store';
const read = <T,>(key: string, fallback: T): T => {
  try { return JSON.parse(localStorage.getItem(key) || '') as T; } catch { return fallback; }
};
const write = (key: string, value: unknown) => {
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(EVENT));
};

export function useStore() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => {
      setFavorites(read<string[]>('lobo-favorites', []));
      setCart(read<CartItem[]>('lobo-cart', []));
      setReady(true);
    };
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => { window.removeEventListener(EVENT, sync); window.removeEventListener('storage', sync); };
  }, []);

  const updateFavorites = useCallback((next: string[]) => write('lobo-favorites', next), []);
  const updateCart = useCallback((next: CartItem[]) => write('lobo-cart', next), []);
  return { favorites, cart, ready, updateFavorites, updateCart };
}

/* ---------- Icons ---------- */

const svg = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
export const SearchIcon = () => <svg {...svg}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>;
export const HeartIcon = ({ filled = false }: { filled?: boolean }) => <svg {...svg} fill={filled ? 'currentColor' : 'none'}><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" /></svg>;
export const BagIcon = () => <svg {...svg}><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></svg>;
const MenuIcon = () => <svg {...svg}><path d="M4 7h16M4 12h16M4 17h10" /></svg>;
const CloseIcon = () => <svg {...svg}><path d="m6 6 12 12M18 6 6 18" /></svg>;
export const TruckIcon = () => <svg {...svg} width={28} height={28}><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17.5" cy="17.5" r="1.8" /></svg>;
export const ReturnIcon = () => <svg {...svg} width={28} height={28}><path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5" /><path d="M4 4v4.5h4.5" /></svg>;
export const ClockIcon = () => <svg {...svg} width={28} height={28}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>;
export const ArrowIcon = () => <svg {...svg} width={16} height={16}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

/* ---------- Header ---------- */

const nav = [
  { href: '/search?c=men', label: 'Men' },
  { href: '/search?c=women', label: 'Women' },
  { href: '/#about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const { cart, ready } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [bump, setBump] = useState(false);
  const count = cart.filter(item => catalog.some(p => p.id === item.id)).reduce((n, item) => n + item.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Animate the bag badge whenever the count changes after load.
  const [lastCount, setLastCount] = useState<number | null>(null);
  if (ready && lastCount !== count) {
    if (lastCount !== null && count > lastCount) setBump(true);
    setLastCount(count);
  }
  useEffect(() => { if (!bump) return; const t = setTimeout(() => setBump(false), 450); return () => clearTimeout(t); }, [bump]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <div className="announcement">
        <p>Free shipping on orders above Rs 5,000<span className="hide-mobile"> <span aria-hidden="true">·</span> Cash on delivery across Pakistan</span></p>
      </div>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="header-inner">
          <button className="icon-button menu-toggle" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><MenuIcon /></button>
          <nav className="main-nav" aria-label="Main navigation">
            {nav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </nav>
          <Link className="logo" href="/" aria-label="LOBO Clothing home">
            <img src="/brand/lobo-wordmark-black.png" alt="LOBO Clothing" width={1247} height={371} />
          </Link>
          <div className="header-icons">
            <Link className="icon-button hide-mobile" href="/search" aria-label="Search"><SearchIcon /></Link>
            <Link className="icon-button" href="/favorites" aria-label="Favorites"><HeartIcon /></Link>
            <Link className="icon-button bag-link" href="/cart" aria-label={`Shopping bag${count ? `, ${count} item${count === 1 ? '' : 's'}` : ''}`}>
              <BagIcon />
              {count > 0 && <span className={`bag-count${bump ? ' bump' : ''}`}>{count}</span>}
            </Link>
          </div>
        </div>
      </header>

      <div className={`drawer-backdrop${open ? ' open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside className={`drawer${open ? ' open' : ''}`} aria-label="Menu" aria-hidden={!open} inert={!open}>
        <div className="drawer-top">
          <img src="/brand/lobo-wordmark-black.png" alt="LOBO Clothing" width={1247} height={371} />
          <button className="icon-button" aria-label="Close menu" onClick={() => setOpen(false)}><CloseIcon /></button>
        </div>
        <nav aria-label="Mobile navigation">
          {[{ href: '/', label: 'Home' }, ...nav, { href: '/search', label: 'Search' }].map((item, i) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} style={{ '--i': i } as React.CSSProperties}>{item.label}<ArrowIcon /></Link>
          ))}
        </nav>
        <p className="drawer-note">Leaders of bold outfits.</p>
      </aside>
    </>
  );
}

/* ---------- Footer ---------- */

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/" aria-label="LOBO Clothing home"><img src="/brand/lobo-logo-black.png" alt="LOBO Clothing" width={1247} height={454} /></Link>
          <p>Leaders of bold outfits. Everyday fashion made to match your lifestyle.</p>
        </div>
        <div className="footer-column">
          <h3>Shop</h3>
          <Link href="/search?c=new">New in</Link>
          <Link href="/search?c=jackets">Varsity jackets</Link>
          <Link href="/search?c=trousers">Trousers</Link>
          <Link href="/search?c=jeans">Women’s jeans</Link>
          <Link href="/search?c=hoodies">Unisex hoodies</Link>
          <Link href="/search?c=men">Men</Link>
          <Link href="/search?c=women">Women</Link>
        </div>
        <div className="footer-column">
          <h3>Help</h3>
          <Link href="/cart">Shopping bag</Link>
          <Link href="/favorites">Favorites</Link>
          <Link href="/contact">Contact &amp; support</Link>
          <a href="https://wa.me/923113234290" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          <Link href="/#about">Our story</Link>
        </div>
        <div className="footer-news">
          <p className="kicker">Stay in the know</p>
          <h2>Let’s get in touch.</h2>
          <p>News, new drops and inspiration from LOBO.</p>
          <p className="footer-contact"><a href="tel:+923113234290">+92 311 3234290</a><a href="mailto:info@loboclothing.com">info@loboclothing.com</a></p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© LOBO Clothing 2026</span>
        <a href="#top" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Back to top ↑</a>
      </div>
    </footer>
  );
}

/* ---------- Scroll reveal ---------- */

export function MotionRoot() {
  useEffect(() => {
    // Reveal with element.animate() instead of adding a class or attribute: React would
    // flag those as hydration mismatches on streamed (Suspense) content.
    const seen = new WeakSet<Element>();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reveal = (el: HTMLElement) => {
      const delay = (Number(getComputedStyle(el).getPropertyValue('--i')) || 0) * 90;
      const ease = 'cubic-bezier(.16, 1, .3, 1)';
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: reduce ? 0 : 900, delay: reduce ? 0 : delay, easing: ease, fill: 'both' });
      if (!reduce) el.animate([{ transform: 'translateY(28px)' }, { transform: 'none' }], { duration: 1000, delay, easing: ease, fill: 'backwards' });
    };
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) { reveal(entry.target as HTMLElement); io.unobserve(entry.target); }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    const scan = () => document.querySelectorAll('[data-reveal]').forEach(el => { if (!seen.has(el)) { seen.add(el); io.observe(el); } });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
  return null;
}

/* ---------- Product image with hover swap ---------- */

export function SwapImage({ src, hover, alt, eager = false }: { src: string; hover?: string; alt: string; eager?: boolean }) {
  return (
    <>
      <img className="img-main" src={src} alt={alt} width={1086} height={1448} loading={eager ? undefined : 'lazy'} />
      {hover && <img className="img-hover" src={hover} alt="" aria-hidden="true" width={1086} height={1448} loading="lazy" />}
    </>
  );
}

/* ---------- Price + badges ---------- */

export function Price({ product, className = '' }: { product: Product; className?: string }) {
  const off = discountPercent(product);
  return (
    <span className={`price ${className}`}>
      {off > 0 && <s aria-label={`Was ${money(product.compareAt!)}`}>{money(product.compareAt!)}</s>}
      <strong aria-label={off > 0 ? `Now ${money(product.price)}` : undefined}>{money(product.price)}</strong>
    </span>
  );
}

export function Badges({ product }: { product: Product }) {
  const off = discountPercent(product);
  if (!off && !product.isNew) return null;
  return (
    <span className="badges">
      {off > 0 && <span className="badge sale">{off}% off</span>}
      {product.isNew && <span className="badge">New</span>}
    </span>
  );
}
