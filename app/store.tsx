'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { catalog, discountPercent, filters, matchesFilter, money, type Product } from './catalog';
import { ArrowIcon, Badges, HeartIcon, Price, SearchIcon, SwapImage, useStore } from './site';

type View = 'search' | 'favorites' | 'product' | 'cart' | 'checkout';
const SIZES = ['S', 'M', 'L', 'XL'];
const WHATSAPP = '923113234290';
const delay = (i: number) => ({ '--i': i }) as React.CSSProperties;

function Card({ product, favorite, toggle, index }: { product: Product; favorite: boolean; toggle: () => void; index: number }) {
  return (
    <article className="product-card shop-card" data-reveal style={delay(index % 4)}>
      <div className="media swap">
        <Link href={`/product/${product.id}`} tabIndex={-1} aria-hidden="true"><SwapImage src={product.images[0].src} hover={product.images[1]?.src} alt="" /></Link>
        <Badges product={product} />
        <button className={`favorite-button${favorite ? ' is-active' : ''}`} aria-label={`${favorite ? 'Remove' : 'Add'} ${product.name} ${favorite ? 'from' : 'to'} favorites`} aria-pressed={favorite} onClick={toggle}><HeartIcon filled={favorite} /></button>
      </div>
      <Link href={`/product/${product.id}`}><h3>{product.name}</h3></Link>
      <p><Price product={product} /></p>
      <span className="card-color"><span className="swatch" style={{ background: product.swatch }} />{product.color}</span>
    </article>
  );
}

function Gallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const images = product.images;
  const go = (step: number) => setActive(i => (i + step + images.length) % images.length);
  const current = images[active];

  return (
    <div className="gallery">
      <div className="gallery-thumbs" role="tablist" aria-label={`${product.name} photos`}>
        {images.map((img, i) => (
          <button key={img.src} role="tab" aria-selected={i === active} aria-label={`Show ${img.label.toLowerCase()} view`} className={i === active ? 'active' : ''} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}>
            <img src={img.src} alt="" width={1086} height={1448} />
            <span>{img.label}</span>
          </button>
        ))}
      </div>
      <div
        className={`gallery-main media${zoom ? ' zooming' : ''}`}
        onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }); }}
        onMouseLeave={() => setZoom(null)}
        onKeyDown={e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
        tabIndex={0}
        aria-label={`${product.name}, ${current.label.toLowerCase()} view. Use the arrow keys to change photo.`}
      >
        {images.map((img, i) => (
          <img key={img.src} src={img.src} alt={i === active ? `${product.name} — ${img.label}` : ''} aria-hidden={i !== active} width={1086} height={1448}
            className={i === active ? 'is-active' : ''}
            style={zoom && i === active ? { transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined} />
        ))}
        <Badges product={product} />
        <button className="gallery-arrow prev" aria-label="Previous photo" onClick={() => go(-1)}><ArrowIcon /></button>
        <button className="gallery-arrow next" aria-label="Next photo" onClick={() => go(1)}><ArrowIcon /></button>
        <div className="gallery-dots" aria-hidden="true">{images.map((img, i) => <i key={img.src} className={i === active ? 'active' : ''} />)}</div>
      </div>
    </div>
  );
}

function Empty({ children, title }: { children: React.ReactNode; title?: string }) {
  return (
    <div className="empty-state">
      {title && <h2>{title}</h2>}
      <p>{children}</p>
      <Link href="/search" className="button">Explore the collection</Link>
    </div>
  );
}

function Title({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return <div className="store-title"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><span>{copy}</span></div>;
}

function Toast({ show, children }: { show: boolean; children: React.ReactNode }) {
  return <div className={`toast${show ? ' show' : ''}`} role="status" aria-live="polite">{show && children}</div>;
}

export function SearchView() {
  const params = useSearchParams();
  const filter = params.get('c') || 'all';
  const [query, setQuery] = useState(params.get('q') || '');
  const { favorites, ready, updateFavorites } = useStore();
  const toggle = (id: string) => updateFavorites(favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites, id]);
  const q = query.toLowerCase().trim();
  const list = catalog.filter(p => matchesFilter(p, filter) && `${p.name} ${p.color} ${p.type}`.toLowerCase().includes(q));
  const label = filters.find(f => f.key === filter)?.label;

  return (
    <div className="store-shell">
      <Title eyebrow="The LOBO edit" title={filter === 'all' || !label ? 'Find your fit' : label} copy={filter === 'women' ? 'Wide-leg jeans, made to move with you.' : 'Explore the collection.'} />
      <label className="search-box">
        <span className="sr-only">Search products</span>
        <SearchIcon />
        <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search jackets, colours…" />
      </label>
      <nav className="filter-chips" aria-label="Filter products">
        {filters.map(f => <Link key={f.key} href={f.key === 'all' ? '/search' : `/search?c=${f.key}`} scroll={false} className={filter === f.key ? 'active' : ''} aria-current={filter === f.key ? 'page' : undefined}>{f.label}</Link>)}
      </nav>
      {list.length ? (
        <>
          <p className="result-count">{list.length} {list.length === 1 ? 'product' : 'products'}</p>
          <div className="shop-grid" key={filter}>
            {list.map((p, i) => <Card key={p.id} index={i} product={p} favorite={ready && favorites.includes(p.id)} toggle={() => toggle(p.id)} />)}
          </div>
        </>
      ) : filter === 'women' && !q ? (
        <Empty title="Women’s denim is on its way.">Wide-leg and cargo jeans are landing soon. Check back for the drop.</Empty>
      ) : (
        <Empty>No products match your search. Try another term.</Empty>
      )}
    </div>
  );
}

export default function Store({ view, id }: { view: Exclude<View, 'search'>; id?: string }) {
  const { favorites, cart, ready, updateFavorites, updateCart } = useStore();
  const [size, setSize] = useState('');
  const [sizeError, setSizeError] = useState(false);
  const [toast, setToast] = useState(false);
  const [completed, setCompleted] = useState(false);

  const product = catalog.find(p => p.id === id);
  const items = cart.flatMap(item => { const p = catalog.find(x => x.id === item.id); return p ? [{ ...item, product: p }] : []; });
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const count = items.reduce((n, item) => n + item.quantity, 0);

  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(false), 3200); return () => clearTimeout(t); }, [toast]);

  function toggle(pid: string) { updateFavorites(favorites.includes(pid) ? favorites.filter(x => x !== pid) : [...favorites, pid]); }
  function add() {
    if (!product) return;
    if (!size) { setSizeError(true); return; }
    const match = cart.find(x => x.id === product.id && x.size === size);
    updateCart(match ? cart.map(x => x === match ? { ...x, quantity: Math.min(10, x.quantity + 1) } : x) : [...cart, { id: product.id, size, quantity: 1 }]);
    setToast(true);
  }

  const whatsappText = product
    ? `Hello, I'm interested in ${product.name}${size ? ` (size ${size})` : ''}.`
    : `Hello, I'd like to order via cash on delivery.${items.length ? `\n${items.map(item => `${item.product.name} · Size ${item.size} · Qty ${item.quantity}`).join('\n')}\nEstimated subtotal: ${money(total)}` : ''}`;
  const whatsapp = <div className="whatsapp-action">
    <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(whatsappText)}`} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
    <p>Opens WhatsApp with a draft message. Nothing is sent until you send it.</p>
  </div>;

  if (view === 'favorites') {
    const list = catalog.filter(p => favorites.includes(p.id));
    return (
      <div className="store-shell">
        <Title eyebrow="The LOBO edit" title="Your favorites" copy="The pieces you love, all in one place." />
        {!ready ? <p className="loading">Loading…</p> : list.length
          ? <div className="shop-grid">{list.map((p, i) => <Card key={p.id} index={i} product={p} favorite toggle={() => toggle(p.id)} />)}</div>
          : <Empty>Your favorites list is empty. Tap the heart on any product to save it here.</Empty>}
      </div>
    );
  }

  if (view === 'product') {
    if (!product) return <div className="store-shell"><Empty>We couldn’t find that product.</Empty></div>;
    const fav = ready && favorites.includes(product.id);
    const related = catalog.filter(p => p.id !== product.id && p.type === product.type).concat(catalog.filter(p => p.type !== product.type)).slice(0, 4);
    return (
      <div className="store-shell">
        <div className="product-detail">
          <Gallery key={product.id} product={product} />
          <div className="detail-info">
            <p className="breadcrumb"><Link href="/search">Shop</Link> <span aria-hidden="true">/</span> <Link href={product.type === 'Varsity Jackets' ? '/search?c=jackets' : product.type === 'Trousers' ? '/search?c=trousers' : product.type === 'Jeans' ? '/search?c=jeans' : product.type === 'Hoodies' ? '/search?c=hoodies' : `/search?c=${product.category}`}>{product.type}</Link></p>
            <h1>{product.name}</h1>
            <div className="price-row"><p className="detail-price"><Price product={product} />{discountPercent(product) > 0 && <span className="save">Save {money(product.compareAt! - product.price)} ({discountPercent(product)}% off)</span>}</p>{product.inStock && <span className="stock"><i />In stock</span>}</div>
            <p className="detail-description">{product.description}</p>
            <p className="detail-color"><span className="swatch" style={{ background: product.swatch }} />Colour: <b>{product.color}</b></p>
            <div className="size-label">Select size <span className={sizeError && !size ? 'error' : ''}>{size || (sizeError ? 'Please choose a size' : 'Choose a size')}</span></div>
            <div className={`sizes${sizeError && !size ? ' shake' : ''}`} role="radiogroup" aria-label="Size">
              {SIZES.map(s => <button key={s} role="radio" aria-checked={size === s} className={size === s ? 'selected' : ''} onClick={() => { setSize(s); setSizeError(false); }}>{s}</button>)}
            </div>
            <div className="detail-actions">
              <button className="button wide" disabled={!ready} onClick={add}>Add to bag</button>
              <button className={`icon-square${fav ? ' is-active' : ''}`} onClick={() => toggle(product.id)} aria-pressed={fav} aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}><HeartIcon filled={fav} /></button>
            </div>
            <ul className="detail-points">
              <li>Cash on delivery across Pakistan</li>
              <li>Free shipping on orders above Rs 5,000</li>
              <li>Hassle-free exchanges within 14 days</li>
            </ul>
            {whatsapp}
          </div>
        </div>
        <section className="related" aria-labelledby="related-title">
          <h2 id="related-title" data-reveal>You may also like</h2>
          <div className="shop-grid">{related.map((p, i) => <Card key={p.id} index={i} product={p} favorite={ready && favorites.includes(p.id)} toggle={() => toggle(p.id)} />)}</div>
        </section>
        <Toast show={toast}><span>Added to your bag — {product.name}, size {size}.</span><Link href="/cart">View bag <ArrowIcon /></Link></Toast>
      </div>
    );
  }

  if (view === 'cart') {
    return (
      <div className="store-shell">
        <Title eyebrow="Your selection" title="Shopping bag" copy={ready && count ? `${count} item${count === 1 ? '' : 's'} in your bag.` : 'Review your items before checkout.'} />
        {!ready ? <p className="loading">Loading…</p> : !items.length ? <Empty>Your shopping bag is empty.</Empty> : (
          <div className="cart-layout">
            <div className="cart-items">
              {items.map(item => (
                <article className="cart-item" key={`${item.id}-${item.size}`}>
                  <Link href={`/product/${item.id}`} className="media"><img src={item.product.image} alt={item.product.name} width={690} height={815} /></Link>
                  <div>
                    <Link href={`/product/${item.id}`}><h3>{item.product.name}</h3></Link>
                    <p>{item.product.color} · Size {item.size}</p>
                    <div className="qty" aria-label={`Quantity for ${item.product.name}`}>
                      <button aria-label="Decrease quantity" disabled={item.quantity <= 1} onClick={() => updateCart(cart.map(x => x.id === item.id && x.size === item.size ? { ...x, quantity: x.quantity - 1 } : x))}>−</button>
                      <span>{item.quantity}</span>
                      <button aria-label="Increase quantity" disabled={item.quantity >= 10} onClick={() => updateCart(cart.map(x => x.id === item.id && x.size === item.size ? { ...x, quantity: x.quantity + 1 } : x))}>+</button>
                    </div>
                    <button className="remove" onClick={() => updateCart(cart.filter(x => !(x.id === item.id && x.size === item.size)))}>Remove</button>
                  </div>
                  <strong>{money(item.product.price * item.quantity)}</strong>
                </article>
              ))}
            </div>
            <aside className="order-summary">
              <h2>Order summary</h2>
              <div><span>Subtotal</span><strong>{money(total)}</strong></div>
              <div><span>Delivery</span><span>{total >= 5000 ? 'Free' : 'Calculated at checkout'}</span></div>
              {total < 5000 && <div className="free-ship"><span>Add {money(5000 - total)} more for free shipping</span><span className="bar"><i style={{ width: `${Math.min(100, (total / 5000) * 100)}%` }} /></span></div>}
              <div className="summary-total"><span>Estimated total</span><strong>{money(total)}</strong></div>
              <Link className="button wide" href="/checkout">Continue to checkout</Link>
              <p>Cash on delivery available.</p>
            </aside>
          </div>
        )}
        {ready && items.length > 0 && whatsapp}
      </div>
    );
  }

  // checkout
  if (completed) {
    return (
      <div className="store-shell">
        <div className="confirmation">
          <span className="check" aria-hidden="true"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24" /><path d="m15 27 7 7 15-16" /></svg></span>
          <h1>Demo order complete</h1>
          <p>This was a mock checkout. No order was placed, no payment was collected, and no message was sent.</p>
          <Link href="/search" className="button">Continue shopping</Link>
        </div>
      </div>
    );
  }
  return (
    <div className="store-shell">
      {!ready ? <p className="loading">Loading…</p> : !items.length ? <Empty>Your bag is empty. Add an item to try checkout.</Empty> : <>
        <Title eyebrow="Almost there" title="Checkout" copy="Demo checkout — no order or payment will be processed." />
        <div className="checkout-layout">
          <form onSubmit={e => { e.preventDefault(); setCompleted(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <h2>Contact information</h2>
            <label>Full name<input name="name" autoComplete="name" required /></label>
            <label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="03XX XXXXXXX" required /></label>
            <label>Email address <span>(optional)</span><input name="email" type="email" autoComplete="email" /></label>
            <h2>Delivery address</h2>
            <label>Street address<input name="address" autoComplete="street-address" required /></label>
            <div className="form-row">
              <label>City<input name="city" autoComplete="address-level2" required /></label>
              <label>Postal code <span>(optional)</span><input name="postal" autoComplete="postal-code" /></label>
            </div>
            <h2>Payment method</h2>
            <div className="payment-option"><strong><i aria-hidden="true" />Cash on delivery</strong><p>Demo only. No payment or order will be processed.</p></div>
            <button className="button wide" type="submit">Place demo order</button>
            <p className="checkout-disclaimer">This checkout is for demonstration only. Your details are not submitted.</p>
          </form>
          <aside className="order-summary">
            <h2>Your order</h2>
            {items.map(item => (
              <div className="checkout-item" key={`${item.id}-${item.size}`}>
                <img src={item.product.image} alt="" width={690} height={815} />
                <span>{item.product.name}<small>Size {item.size} · Qty {item.quantity}</small></span>
                <strong>{money(item.product.price * item.quantity)}</strong>
              </div>
            ))}
            <div className="summary-total"><span>Estimated total</span><strong>{money(total)}</strong></div>
            <p>{total >= 5000 ? 'Free shipping applies to this order.' : 'Delivery charges are not included in this demo.'}</p>
            <Link className="text-link" href="/cart">Edit bag</Link>
          </aside>
        </div>
        {whatsapp}
      </>}
    </div>
  );
}
