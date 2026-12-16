"use client";

import { useEffect, useState } from "react";

type Page = "home" | "shop" | "product" | "guide" | "rituals" | "about" | "cart" | "checkout" | "track" | "contact";
type Candle = {
  id: string;
  color: string;
  name: string;
  meaning: string;
  description: string;
  occasion: string;
  hex: string;
  pale: string;
  price: string;
  stock: string;
  image: string;
  deity: string;
  blessingCn: string;
  blessing: string;
  deityImage: string;
};
type ProductKind = "single" | "pair";
type ShopFilter = "all" | ProductKind;
type CartItem = { id: string; candle: Candle; qty: number; wish: string; format: ProductKind };
const pages: Page[] = ["home", "shop", "product", "guide", "rituals", "about", "cart", "checkout", "track", "contact"];
const CART_KEY = "khlang-demo-cart";

const candles: Candle[] = [
  { id: "pink", color: "Lotus Pink", name: "Pink Lotus Candle", meaning: "Love", description: "A pink candle associated with Yue Lao, the Old Man Under the Moon.", occasion: "Set an intention for love.", hex: "#e9a3b5", pale: "#f6dfe4", price: "฿279", stock: "Availability pending", image: "/assets/candle-pink.png", deity: "Yue Lao (Old Man Under the Moon)", blessingCn: "百年好合", blessing: "Love", deityImage: "/assets/deity-pink.webp" },
  { id: "green", color: "Jade Green", name: "Green Lotus Candle", meaning: "Health", description: "A green candle associated with the Medicine Buddha.", occasion: "Set an intention for health.", hex: "#82b86d", pale: "#e0eddb", price: "฿279", stock: "Availability pending", image: "/assets/candle-green.png", deity: "Medicine Buddha (Bhaisajyaguru)", blessingCn: "身體健康", blessing: "Health", deityImage: "/assets/deity-green.webp" },
  { id: "white", color: "Ivory White", name: "White Lotus Candle", meaning: "Purification", description: "A white candle associated with Thousand-Armed Guanyin.", occasion: "Set an intention for purification.", hex: "#d8d5c5", pale: "#f3f1e9", price: "฿279", stock: "Availability pending", image: "/assets/candle-white.png", deity: "Thousand-Armed Guanyin", blessingCn: "清淨自在", blessing: "Purification", deityImage: "/assets/deity-white.webp" },
  { id: "yellow", color: "Auspicious Yellow", name: "Yellow Lotus Candle", meaning: "Good Fortune", description: "A yellow candle associated with Zhao Gongming, the Martial God of Wealth.", occasion: "Set an intention for good fortune.", hex: "#e5dc3d", pale: "#f3f0c6", price: "฿279", stock: "Availability pending", image: "/assets/candle-yellow.png", deity: "Zhao Gongming (Martial God of Wealth)", blessingCn: "招財進寶", blessing: "Good Fortune", deityImage: "/assets/deity-yellow.webp" },
  { id: "orange", color: "Golden Orange", name: "Orange Lotus Candle", meaning: "Protection", description: "An orange candle associated with Weituo, a guardian bodhisattva.", occasion: "Set an intention for protection.", hex: "#e59b18", pale: "#f4e3c5", price: "฿279", stock: "Availability pending", image: "/assets/candle-orange.png", deity: "Weituo (Guardian Bodhisattva)", blessingCn: "神恩庇佑", blessing: "Protection", deityImage: "/assets/deity-orange.webp" },
  { id: "purple", color: "Amethyst Purple", name: "Purple Lotus Candle", meaning: "Joy", description: "A purple candle associated with Maitreya.", occasion: "Set an intention for joy.", hex: "#a957bd", pale: "#eadcf0", price: "฿279", stock: "Availability pending", image: "/assets/candle-purple.png", deity: "Maitreya (Mile)", blessingCn: "福壽康寧", blessing: "Joy", deityImage: "/assets/deity-purple.webp" },
  { id: "blue", color: "Pale Blue", name: "Blue Lotus Candle", meaning: "Learning", description: "A blue candle associated with Manjushri, the bodhisattva of wisdom.", occasion: "Set an intention for learning.", hex: "#8abbd6", pale: "#dceaf1", price: "฿279", stock: "Availability pending", image: "/assets/candle-blue.png", deity: "Manjushri (Bodhisattva of Wisdom)", blessingCn: "智慧如海", blessing: "Learning", deityImage: "/assets/deity-blue.webp" },
  { id: "red", color: "Auspicious Red", name: "Red Lotus Candle", meaning: "Career", description: "A red candle associated with Samantabhadra.", occasion: "Set an intention for your career.", hex: "#cb4439", pale: "#f0d7d2", price: "฿279", stock: "Availability pending", image: "/assets/candle-red.png", deity: "Samantabhadra (Puxian)", blessingCn: "步步高昇", blessing: "Career", deityImage: "/assets/deity-red.webp" },
];

const productByKind = {
  single: { id: "single", name: "Lite Blessing", quantity: "1 candle", note: "One candle in your choice of color, with space for a wish.", price: 279 },
  pair: { id: "pair", name: "Khlang Blessing", quantity: "2 candles", note: "Two candles for two intentions.", price: 333 },
} as const;
const products = Object.values(productByKind);
const formatBaht = (value: number) => `฿${value.toLocaleString("en-TH")}`;
const productPrices = products.map((product) => `${product.name} ${formatBaht(product.price)}`).join(" · ");
const cartItemTotal = (item: CartItem) => productByKind[item.format].price * item.qty;

function restoreCart(): CartItem[] {
  try {
    const stored: unknown = JSON.parse(sessionStorage.getItem(CART_KEY) ?? "[]");
    if (!Array.isArray(stored)) return [];
    // Accept the original Thai and English labels from saved carts.
    const legacyFormats = new Map<string, CartItem["format"]>([
      ["เทียนเดี่ยว", "single"],
      ["เทียนคู่", "pair"],
      ["Single Candle", "single"],
      ["Candle Pair", "pair"],
    ]);
    return stored.flatMap<CartItem>((line) => {
      if (!line || typeof line.id !== "string" || !Number.isSafeInteger(line.qty) || line.qty < 1) return [];
      const format = legacyFormats.get(line.format) ?? line.format;
      if (format !== "single" && format !== "pair") return [];
      const candle = candles.find((entry) => entry.id === line.candle?.id);
      if (!candle) return [];
      const wish = typeof line.wish === "string" ? line.wish.slice(0, 180) : "";
      return [{ id: line.id, qty: line.qty, candle, wish, format }];
    });
  } catch {
    return [];
  }
}

const Icon = ({ name }: { name: "search" | "bag" | "menu" | "close" | "arrow" | "plus" | "minus" | "trash" }) => {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bag: <><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    plus: <path d="M12 5v14M5 12h14" />,
    minus: <path d="M5 12h14" />,
    trash: <><path d="M5 7h14M9 7V4h6v3m2 0-1 13H8L7 7" /><path d="M10 11v5m4-5v5" /></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">{paths[name]}</svg>;
};

function App() {
  const [page, setPage] = useState<Page>("home");
  const [selected, setSelected] = useState(candles[0]);
  const [menu, setMenu] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wish, setWish] = useState("");
  const [format, setFormat] = useState<ProductKind>("single");
  const [filter, setFilter] = useState<ShopFilter>("all");
  const [query, setQuery] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [cartLoaded, setCartLoaded] = useState(false);

  useEffect(() => {
    const readLocation = () => {
      const [target, product, color] = window.location.hash.slice(1).split("/");
      const retiredProduct = target === "product" && product === "water";
      const next = retiredProduct ? "shop" : pages.find((entry) => entry === target) ?? "home";
      if (retiredProduct) window.history.replaceState(window.history.state, "", "#shop");
      if (next === "product") {
        setFormat(product === "pair" ? "pair" : "single");
        const nextCandle = candles.find((entry) => entry.id === color);
        if (nextCandle) setSelected(nextCandle);
      }
      setPage(next);
      setMenu(false);
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    readLocation();
    setCart(restoreCart());
    setCartLoaded(true);
    window.addEventListener("hashchange", readLocation);
    return () => window.removeEventListener("hashchange", readLocation);
  }, []);

  useEffect(() => {
    if (!cartLoaded) return;
    try {
      sessionStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // The current cart remains available when browser storage is disabled.
    }
  }, [cart, cartLoaded]);

  const navigate = (next: Page, product: ProductKind = "single", candle = selected) => {
    const hash = next === "product" ? `product/${product}/${candle.id}` : next;
    if (next === "checkout") setConfirmed(false);
    if (next === "product") {
      setFormat(product);
      setSelected(candle);
    }
    if (window.location.hash !== `#${hash}`) window.location.hash = hash;
    setPage(next);
    setMenu(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const openProduct = (product: ProductKind, candle?: Candle) => navigate("product", product, candle);
  const addToCart = (qty: number, destination: "cart" | "checkout") => {
    const item: CartItem = {
      id: globalThis.crypto.randomUUID(),
      candle: selected,
      qty,
      wish: wish.trim(),
      format,
    };
    setCart((items) => {
      const match = items.find((line) => line.candle.id === item.candle.id && line.format === item.format && line.wish === item.wish);
      return match ? items.map((line) => line.id === match.id ? { ...line, qty: line.qty + item.qty } : line) : [...items, item];
    });
    setWish("");
    navigate(destination);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="site-shell">
      <Header page={page} navigate={navigate} cartCount={cartCount} menu={menu} setMenu={setMenu} onSearch={() => { setFilter("all"); navigate("shop"); requestAnimationFrame(() => document.getElementById("shop-search")?.focus()); }} />
      <main>
        {page === "home" && <Home selected={selected} setSelected={setSelected} navigate={navigate} wish={wish} setWish={setWish} openProduct={openProduct} />}
        {page === "shop" && <Shop filter={filter} setFilter={setFilter} query={query} setQuery={setQuery} openProduct={openProduct} />}
        {page === "product" && <Product selected={selected} setSelected={setSelected} wish={wish} setWish={setWish} format={format} setFormat={setFormat} addToCart={addToCart} />}
        {page === "guide" && <Guide selected={selected} setSelected={setSelected} navigate={navigate} />}
        {page === "rituals" && <Rituals />}
        {page === "about" && <About />}
        {page === "cart" && <Cart cart={cart} setCart={setCart} navigate={navigate} />}
        {page === "checkout" && <Checkout cart={cart} navigate={navigate} confirmed={confirmed} confirm={() => { setConfirmed(true); setCart([]); window.scrollTo({ top: 0, behavior: "instant" }); }} />}
        {page === "track" && <Tracking />}
        {page === "contact" && <Contact />}
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}

function Header({ navigate, cartCount, menu, setMenu, page, onSearch }: { onSearch: () => void; navigate: (p: Page) => void; cartCount: number; menu: boolean; setMenu: (v: boolean) => void; page: Page }) {
  const nav: [string, Page][] = [["Home", "home"], ["Shop", "shop"], ["Candle Guide", "guide"], ["Rituals", "rituals"], ["Our Story", "about"], ["Contact", "contact"]];
  return <header className="header">
    <button className="brand" onClick={() => navigate("home")} aria-label="KHLANG home"><img src="/assets/khlang-logo-brown.png" alt="KHLANG" /></button>
    <nav className={menu ? "nav open" : "nav"} aria-label="Main navigation">
      {nav.map(([label, target]) => <button className={page === target ? "active" : ""} aria-current={page === target ? "page" : undefined} onClick={() => navigate(target)} key={target}>{label}</button>)}
      <button className="mobile-only" onClick={() => navigate("track")}>Track Order</button>
    </nav>
    <div className="actions">
      <button aria-label="Search" onClick={onSearch}><Icon name="search" /></button>
      <button className="bag" onClick={() => navigate("cart")} aria-label={`Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}><Icon name="bag" />{cartCount > 0 && <b>{cartCount}</b>}</button>
      <button className="menu" onClick={() => setMenu(!menu)} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu}><Icon name={menu ? "close" : "menu"} /></button>
    </div>
  </header>;
}

function Home({ selected, setSelected, navigate, wish, setWish, openProduct }: { selected: Candle; setSelected: (c: Candle) => void; navigate: (p: Page) => void; wish: string; setWish: (s: string) => void; openProduct: (kind: ProductKind, candle?: Candle) => void }) {
  return <>
    <section className="hero">
      <div className="cloud cloud-a" /><div className="cloud cloud-b" />
      <img className="hero-lotus" src="/assets/khlang-lotus.png" alt="" />
      <div className="hero-copy reveal" key={selected.id}>
        <p className="eyebrow">KHLANG · Sacred Intentions</p>
        <h1>Light a Candle<br />With Intention</h1>
        <p className="selected-name">{selected.name}</p>
        <h2>{selected.meaning}</h2>
        <div className="deity-signature"><img src={selected.deityImage} alt={selected.deity} /><span><small>Blessing · <span lang="zh-Hant">{selected.blessingCn}</span></small><b>{selected.deity}</b></span></div>
        <p className="lead">{selected.description}</p>
        <p className="occasion">{selected.occasion}</p>
        <div className="hero-cta"><button className="btn primary" onClick={() => navigate("product")}>Choose This Candle <Icon name="arrow" /></button><button className="text-link" onClick={() => navigate("guide")}>Explore Its Meaning</button></div>
      </div>
      <div className="hero-visual">
        <span className="orbit-word">Set an Intention · Make a Wish · Light a Candle</span>
        <div className="glow" style={{ background: selected.hex }} />
        <CandleVisual candle={selected} />
        <img className="lotus-small" src="/assets/khlang-lotus.png" alt="" />
      </div>
      <div className="swatch-panel">
        <span>Choose Your Color</span>
        <div className="swatches">{candles.map((c) => <button key={c.id} className={selected.id === c.id ? "swatch active" : "swatch"} style={{ "--swatch": c.hex } as React.CSSProperties} onClick={() => setSelected(c)} aria-label={c.color}><i /><small>{c.color}</small></button>)}</div>
        <div className="availability"><span>{selected.price} <small>each</small></span><span className="dot" /> {selected.stock}</div>
      </div>
    </section>
    <IntentionSection setSelected={setSelected} navigate={navigate} />
    <Collection navigate={navigate} openProduct={openProduct} />
    <section className="ritual-preview section-pad">
      <div className="ritual-art"><img src="/assets/khlang-box.png" alt="KHLANG packaging with a lotus design" /><img className="calligraphy" src="/assets/blessing-health.png" alt="Auspicious Chinese calligraphy" /></div>
      <div className="editorial-copy"><p className="eyebrow">The Sacred Ritual</p><h2>Every Flame<br />Carries an Intention</h2><p>KHLANG draws on Thai–Chinese culture and the artistry of auspicious rituals.</p><button className="text-link" onClick={() => navigate("rituals")}>Explore the Rituals <Icon name="arrow" /></button></div>
    </section>
    <WishSection wish={wish} setWish={setWish} selected={selected} setSelected={setSelected} addToCart={() => openProduct("single", selected)} />
    <StoryPreview navigate={navigate} />
    <Knowledge navigate={navigate} />
  </>;
}

function CandleVisual({ candle, small = false }: { candle: Candle; small?: boolean }) {
  return <div className={small ? "candle product-photo small" : "candle product-photo"} style={{ "--accent": candle.hex } as React.CSSProperties}>
    <span className="photo-halo" />
    <img src={candle.image} alt={candle.name} />
  </div>;
}

function IntentionSection({ setSelected, navigate }: { setSelected: (c: Candle) => void; navigate: (p: Page) => void }) {
  return <section className="section-pad intentions"><header className="section-heading"><div><p className="eyebrow">Find your intention</p><h2>What Color Reflects<br />Your Intention?</h2></div><p>Start with how you feel today and explore what each color represents.</p></header>
    <div className="intention-grid">{candles.map((c, i) => <article className="intention-card" key={c.id} style={{ "--card-bg": c.pale } as React.CSSProperties}>
      <span className="num">{String(i + 1).padStart(2, "0")}</span><CandleVisual candle={c} small /><div><p>{c.color} · <span lang="zh-Hant">{c.blessingCn}</span></p><h3>{c.meaning}</h3><small className="card-deity">{c.deity}</small><button onClick={() => { setSelected(c); navigate("guide"); }}>Explore the Meaning <Icon name="arrow" /></button></div>
    </article>)}</div>
  </section>;
}

function Collection({ navigate, openProduct }: { navigate: (p: Page) => void; openProduct: (kind: ProductKind) => void }) {
  return <section className="collection section-pad"><header className="center-heading"><p className="eyebrow">The sacred collection</p><h2>Gifts for Every Intention</h2><p>{productPrices}</p></header>
    <div className="product-grid">{products.map((p) => <article className="product-card" key={p.id}>
      <div className="product-image"><div className={p.id === "pair" ? "pair" : undefined}><CandleVisual candle={p.id === "pair" ? candles[1] : candles[0]} small />{p.id === "pair" && <CandleVisual candle={candles[0]} small />}</div><span className="stock">Availability pending</span></div>
      <p>{p.quantity}</p><h3>{p.name}</h3><small className={p.id === "pair" ? "single-line-note" : undefined}>{p.note}</small><div className="product-bottom"><b>{formatBaht(p.price)}</b><button onClick={() => openProduct(p.id)}>View Details <Icon name="arrow" /></button></div>
    </article>)}</div><button className="btn outline center" onClick={() => navigate("shop")}>Shop All</button>
  </section>;
}

function WishSection({ wish, setWish, selected, setSelected, addToCart }: { wish: string; setWish: (v: string) => void; selected: Candle; setSelected: (c: Candle) => void; addToCart: () => void }) {
  return <section className="wish section-pad">
    <img className="wish-lotus" src="/assets/khlang-lotus.png" alt="" />
    <div className="wish-intro"><p className="eyebrow">Make a Wish</p><h2>Put Your Intention<br />Into Words</h2><p>Your wish stays on this device for your demo order and remains private.</p></div>
    <div className="wish-card"><div className="seal">KHLANG</div><label htmlFor="wish">My Wish or Promise</label><textarea id="wish" maxLength={180} value={wish} onChange={(e) => setWish(e.target.value)} placeholder="I hope to honor my intention to…" /><span className="counter">{wish.length}/180</span><div className="wish-select"><span>Pair with</span><select aria-label="Pair with candle color" value={selected.id} onChange={(e) => setSelected(candles.find((c) => c.id === e.target.value) || candles[0])}>{candles.map((c) => <option value={c.id} key={c.id}>{c.color}</option>)}</select></div><div className="wish-preview"><span>Intention Preview</span><p>{wish || "Your words will appear here."}</p></div><button className="btn primary" onClick={() => addToCart()}>View Selected Candle <Icon name="arrow" /></button></div>
  </section>;
}

function StoryPreview({ navigate }: { navigate: (p: Page) => void }) {
  return <section className="story-preview section-pad"><div className="story-frame"><img src="/assets/khlang-box.png" alt="KHLANG packaging" /><span>THAI–CHINESE<br />SPIRITUAL<br />AESTHETICS</span></div><div><p className="eyebrow">Our Story</p><h2>Where Tradition Meets<br />Contemporary Design</h2><p>KHLANG brings cultural traditions, lotus motifs, auspicious calligraphy, and intention-setting into contemporary objects.</p><button className="text-link" onClick={() => navigate("about")}>Get to Know KHLANG <Icon name="arrow" /></button></div></section>;
}

function Knowledge({ navigate }: { navigate: (p: Page) => void }) {
  const items = [["01", "Color Meanings", "Explore the meaning and intention behind each candle color."], ["02", "Candle Safety", "Prepare your space and take care when lighting or extinguishing candles."], ["03", "Candle Sealing Ritual", "Ritual instructions are pending."], ["04", "Frequently Asked Questions", "Find answers about products, shipping, and care."]];
  return <section className="knowledge section-pad"><header><p className="eyebrow">Spiritual knowledge</p><h2>Learn About<br />the Traditions</h2></header><div>{items.map(([n, title, desc]) => <button key={n} onClick={() => navigate(n === "04" ? "contact" : "guide")}><span>{n}</span><b>{title}</b><p>{desc}</p><Icon name="arrow" /></button>)}</div></section>;
}

function Shop({ filter, setFilter, query, setQuery, openProduct }: { filter: ShopFilter; setFilter: (v: ShopFilter) => void; query: string; setQuery: (value: string) => void; openProduct: (kind: ProductKind, candle?: Candle) => void }) {
  const cats = ["all", "single", "pair"] as const;
  const search = query.trim().normalize().toLowerCase();
  const matches = (value: string) => value.normalize().toLowerCase().includes(search);
  const matchesCandle = (candle: Candle) => matches([candle.name, candle.color, candle.meaning, candle.deity, candle.blessingCn, candle.id].join(" "));
  const visible = products.filter((product) => (filter === "all" || product.id === filter) &&
    (!search || matches([product.name, product.quantity, product.note].join(" "))));
  const candleResults = search ? candles.filter(matchesCandle) : [];
  return <div className="inner-page shop-page"><PageTitle eyebrow="Sacred collection" title="Shop by Intention" text={productPrices} />
    <label className="shop-search" htmlFor="shop-search">Search Products<input id="shop-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Product name, color, or intention" /></label>
    <div className="filters">{cats.map((c) => <button className={filter === c ? "active" : ""} aria-pressed={filter === c} onClick={() => setFilter(c)} key={c}>{c === "all" ? "All" : productByKind[c].name}</button>)}</div>
    <div className="shop-grid">
      {visible.map((product) => (
        <article key={product.id}>
          <div>
            <div className={product.id === "pair" ? "shop-candle-pair" : undefined}>
              <CandleVisual candle={candles[0]} small />
              {product.id === "pair" && <CandleVisual candle={candles[1]} small />}
            </div>
          </div>
          <span>{product.quantity}</span><h3>{product.name}</h3><p>{product.note}</p><b>{formatBaht(product.price)}</b>
          <button onClick={() => openProduct(product.id)}>Select Product <Icon name="arrow" /></button>
        </article>
      ))}
      {candleResults.map((candle) => (
        <article key={candle.id}>
          <div><CandleVisual candle={candle} small /></div><span>{candle.color}</span><h3>{candle.name}</h3><p>{candle.meaning}</p>
          <b>{filter === "pair" ? formatBaht(productByKind.pair.price) : candle.price}</b>
          <button onClick={() => openProduct(filter === "all" ? "single" : filter, candle)}>Select Product <Icon name="arrow" /></button>
        </article>
      ))}
    </div>
    {!visible.length && !candleResults.length && <p role="status">No products match your search.</p>}
  </div>;
}

function Quantity({ qty, change }: { qty: number; change: (delta: number) => void }) {
  return <div className="quantity">
    <button type="button" aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => change(-1)}><Icon name="minus" /></button>
    <span aria-live="polite">{qty}</span>
    <button type="button" aria-label="Increase quantity" onClick={() => change(1)}><Icon name="plus" /></button>
  </div>;
}

function Product({ selected, setSelected, wish, setWish, format, setFormat, addToCart }: { selected: Candle; setSelected: (c: Candle) => void; wish: string; setWish: (v: string) => void; format: ProductKind; setFormat: (v: ProductKind) => void; addToCart: (qty: number, destination: "cart" | "checkout") => void }) {
  const [qty, setQty] = useState(1);
  return <div className="product-page inner-page"><div className="gallery"><span>Product Mockup</span><div className="glow" style={{ background: selected.hex }} /><CandleVisual candle={selected} /></div>
    <div className="product-info"><p className="eyebrow">Candle of intention</p><h1>{selected.name}</h1><h2>{selected.meaning}</h2><div className="deity-signature product-deity"><img src={selected.deityImage} alt={selected.deity} /><span><small lang="zh-Hant">{selected.blessingCn}</small><b>{selected.deity}</b></span></div><p>{selected.description}</p><div className="price">{formatBaht(productByKind[format].price)}<small>{productByKind[format].quantity}</small></div>
      <fieldset><legend>Choose a Color · {selected.color}</legend><div className="swatches">{candles.map((c) => <button key={c.id} className={selected.id === c.id ? "swatch active" : "swatch"} style={{ "--swatch": c.hex } as React.CSSProperties} onClick={() => setSelected(c)} aria-label={c.color}><i /></button>)}</div></fieldset>
      <fieldset><legend>Candle Format</legend><div className="segmented">{products.map((product) => <button className={format === product.id ? "active" : ""} onClick={() => setFormat(product.id)} key={product.id}>{product.name}</button>)}</div></fieldset>
      <label className="wish-label">Personal Wish <span>{wish.length}/180</span><textarea maxLength={180} value={wish} onChange={(e) => setWish(e.target.value)} placeholder="Write your intention (optional)" /></label>
      <div className="gift-option included"><span><b>Complimentary KHLANG Packaging</b><small>Packaging is included with your order.</small></span></div>
      <div className="purchase"><Quantity qty={qty} change={(delta) => setQty((value) => Math.max(1, value + delta))} /><button className="btn primary" onClick={() => addToCart(qty, "cart")}>Add to Cart</button></div>
      <button className="btn outline full" onClick={() => addToCart(qty, "checkout")}>Buy Now · Demo</button><p className="disclaimer">Color meanings are illustrative. Spiritual outcomes are personal and cannot be guaranteed.</p>
    </div></div>;
}

function Guide({ selected, setSelected, navigate }: { selected: Candle; setSelected: (c: Candle) => void; navigate: (p: Page) => void }) {
  return <div className="guide-page inner-page"><PageTitle eyebrow="Candle guide" title="A Meaning for Every Color" text="Choose a color to explore its meaning." />
    <div className="guide-stage" style={{ "--guide": selected.pale } as React.CSSProperties}><div><CandleVisual candle={selected} /></div><div><p className="eyebrow">{selected.color}</p><h2>{selected.meaning}</h2><div className="deity-signature guide-deity"><img src={selected.deityImage} alt={selected.deity} /><span><small lang="zh-Hant">{selected.blessingCn}</small><b>{selected.deity}</b></span></div><p>{selected.description}</p><dl><div><dt>Associated Intention</dt><dd>{selected.occasion}</dd></div><div><dt>Candle Safety</dt><dd>Place the candle on a heat-resistant surface away from flammable materials, and never leave it burning unattended.</dd></div></dl><button className="btn primary" onClick={() => navigate("product")}>Choose This Candle</button></div></div>
    <div className="guide-tabs">{candles.map((c) => <button className={c.id === selected.id ? "active" : ""} onClick={() => setSelected(c)} key={c.id}><i style={{ background: c.hex }} /><span>{c.color} · <span lang="zh-Hant">{c.blessingCn}</span></span><b>{c.meaning}</b><small>{c.deity}</small></button>)}</div>
    <div className="safe-note"><b>Candle Sealing Ritual</b><p>Details of the candle sealing ritual are pending.</p></div>
  </div>;
}

function RitualVideo({ url, label, onEnded }: { url: string; label: string; onEnded: () => void }) {
  const [source, setSource] = useState<string>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let objectUrl: string | undefined;
    async function load() {
      try {
        const response = await fetch(url, {
          headers: { Range: "bytes=0-1" },
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Video request returned ${response.status}`);
        if (response.status === 206) {
          await response.body?.cancel();
          setSource(url);
          return;
        }
        // A local Blob lets Safari seek when the host only serves the full file.
        const clip = await response.blob();
        if (controller.signal.aborted) return;
        objectUrl = URL.createObjectURL(clip);
        setSource(objectUrl);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }
    void load();
    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [url]);

  return <>
    <video controls autoPlay muted playsInline aria-label={label} src={source} onEnded={onEnded} />
    {!source && <p className="ritual-video-status" role="status">
      {failed ? <a href={url}>Open video file</a> : "Loading video…"}
    </p>}
  </>;
}

function Rituals() {
  const videos = ["/videos/ritual-1-720p.mp4", "/videos/ritual-1216-edit-720p.mp4"];
  const [videoIndex, setVideoIndex] = useState(0);
  return <div className="ritual-page inner-page"><PageTitle eyebrow="Rituals & ceremonies" title="Rituals, Then and Now" text="Explore the meanings of auspicious calligraphy, lotus flowers, and candlelight." />
    <div className="ritual-hero"><img src="/assets/blessing-wealth.png" alt="Auspicious Chinese calligraphy" /><div><span>01 / ORIGIN</span><h2>Auspicious Calligraphy,<br />Lotus Flowers, and Candlelight</h2><p>Auspicious Chinese calligraphy appears alongside lotus motifs and candlelight.</p></div></div>
    <div className="ritual-chapters"><article><span>02</span><h3>Consecration</h3><p>Consecration details are pending.</p></article><article><span>03</span><h3>Setting an Intention</h3><p>Write a personal promise and keep it private.</p></article></div>
    <div className="ritual-videos">
      <RitualVideo
        key={videos[videoIndex]}
        label={`Ritual video ${videoIndex + 1}`}
        url={videos[videoIndex]}
        onEnded={() => setVideoIndex((current) => (current + 1) % videos.length)}
      />
      <div className="ritual-video-navigation">
        <button type="button" aria-label="Previous video" disabled={videoIndex === 0} onClick={() => setVideoIndex(videoIndex - 1)}>←</button>
        <button type="button" aria-label="Next video" disabled={videoIndex === videos.length - 1} onClick={() => setVideoIndex(videoIndex + 1)}>→</button>
      </div>
    </div>
  </div>;
}

function About() {
  return <div className="about-page inner-page"><PageTitle eyebrow="Our story" title="KHLANG — Meaning You Can Hold" text="Objects for setting intentions, inspired by Thai–Chinese aesthetics and contemporary design." />
    <section><div className="about-image"><img src="/assets/khlang-box.png" alt="KHLANG box with a lotus design" /></div><div><p className="eyebrow">Brand philosophy</p><h2>A Moment to Pause<br />and Listen to Yourself</h2><p>KHLANG pairs lotus motifs and auspicious calligraphy with pink and jade tones and lines inspired by ritual objects.</p></div></section>
    <div className="values"><article><span>01</span><h3>Respect Cultural Roots</h3><p>We tell these stories with care and avoid making unsupported claims or inventing teachings.</p></article><article><span>02</span><h3>Design With Care</h3><p>We create experiences that are calm, beautiful, and easy to use.</p></article><article><span>03</span><h3>Keep Your Intention Personal</h3><p>Your intentions are yours to keep private.</p></article></div>
  </div>;
}

function Cart({ cart, setCart, navigate }: { cart: CartItem[]; setCart: React.Dispatch<React.SetStateAction<CartItem[]>>; navigate: (p: Page) => void }) {
  const update = (id: string, n: number) => setCart((all) => all.map((x) => x.id === id ? { ...x, qty: Math.max(1, x.qty + n) } : x));
  const total = cart.reduce((sum, item) => sum + cartItemTotal(item), 0);
  return <div className="cart-page inner-page"><PageTitle eyebrow="Your selection" title="Your Cart" text={`${cart.reduce((count, item) => count + item.qty, 0)} in your cart · ${productPrices}`} />
    {cart.length === 0 ? <div className="empty"><img src="/assets/khlang-lotus.png" alt="" /><h2>Your cart is empty.</h2><button className="btn primary" onClick={() => navigate("shop")}>Browse Products</button></div> :
    <div className="cart-layout"><div>{cart.map((item) => <article className="cart-item" key={item.id}><div><CandleVisual candle={item.candle} small /></div><section><span>{productByKind[item.format].name} · {item.candle.color}</span><h3>{item.candle.name}</h3>{item.wish && <p>“{item.wish}”</p>}<small>Complimentary KHLANG Packaging</small><Quantity qty={item.qty} change={(delta) => update(item.id, delta)} /></section><b>{formatBaht(cartItemTotal(item))}</b><button className="remove" onClick={() => setCart((all) => all.filter((x) => x.id !== item.id))} aria-label="Remove item"><Icon name="trash" /></button></article>)}</div>
      <aside><h3>Order Summary</h3><div><span>Subtotal</span><b>{formatBaht(total)}</b></div><div><span>Shipping</span><b>Calculated later</b></div><hr /><div><span>Total</span><b>{formatBaht(total)}</b></div><p>Shipping is excluded from the total. This demo does not update stock or charge you.</p><button className="btn primary full" onClick={() => navigate("checkout")}>Continue to Shipping</button></aside>
    </div>}
  </div>;
}

function Checkout({ cart, navigate, confirmed, confirm }: { cart: CartItem[]; navigate: (p: Page) => void; confirmed: boolean; confirm: () => void }) {
  const total = cart.reduce((sum, item) => sum + cartItemTotal(item), 0);
  if (confirmed) return <div className="confirmation inner-page"><div className="seal">KHLANG</div><p className="eyebrow">Prototype order</p><h1>Demo Order Confirmed</h1><p>No payment was taken and no personal information was sent. Your demo order number is <b>KHLANG-DEMO</b></p><button className="btn primary" onClick={() => navigate("track")}>View Demo Status</button></div>;
  if (!cart.length) return <div className="inner-page"><PageTitle eyebrow="Checkout" title="Your Cart Is Empty" text="Choose a product to start a demo order." /><button className="btn primary" onClick={() => navigate("shop")}>Browse Products</button></div>;
  return <div className="checkout-page inner-page"><PageTitle eyebrow="Checkout · Prototype" title="Shipping Details" text="This demo does not send or save your details or process payments." /><div className="checkout-layout"><form onSubmit={(e) => { e.preventDefault(); confirm(); }}><h2>01 · Recipient Details</h2><div className="form-grid"><label>Full Name<input required placeholder="Recipient name" /></label><label>Phone<input required type="tel" autoComplete="tel" placeholder="0XX XXX XXXX" /></label><label className="wide">Email<input type="email" required placeholder="name@example.com" /></label><label className="wide">Address<textarea required placeholder="House number, street, and subdistrict" /></label><label>Province<input required /></label><label>Postal Code<input required inputMode="numeric" pattern="[0-9]{5}" autoComplete="postal-code" /></label></div><h2>02 · Shipping</h2><label className="radio"><input type="radio" defaultChecked name="shipping" /><span><b>Standard Shipping</b><small>Cost and delivery time are pending.</small></span></label><h2>03 · Payment</h2><div className="prototype-notice">No payment will be collected in this demo.</div><button className="btn primary full" disabled={!cart.length}>Confirm Demo Order</button></form><aside><h3>Your Order</h3>{cart.map((item) => <div className="mini-item" key={item.id}><i style={{ background: item.candle.hex }} /><span>{item.candle.name}<small>{productByKind[item.format].name} · Qty {item.qty}</small></span><b>{formatBaht(cartItemTotal(item))}</b></div>)}<hr /><div className="total"><span>Subtotal</span><b>{formatBaht(total)}</b></div><small className="shipping-note">Shipping excluded</small></aside></div></div>;
}

function Tracking() {
  const [number, setNumber] = useState(""); const [searched, setSearched] = useState<"idle" | "found" | "missing">("idle");
  return <div className="tracking-page inner-page"><PageTitle eyebrow="Order tracking · Prototype" title="Track Your Order" text="Enter your order number to check its status." /><form onSubmit={(e) => { e.preventDefault(); setSearched(number.trim().toUpperCase() === "KHLANG-DEMO" ? "found" : "missing"); }}><input required aria-label="Order number" value={number} onChange={(e) => { setNumber(e.target.value); setSearched("idle"); }} placeholder="Order number" /><button className="btn primary">Check Status</button></form>{searched === "missing" && <p role="status">Order number not found. Try KHLANG-DEMO.</p>}{searched === "found" && <div className="status-card" role="status"><header><span>Demo Order Number</span><b>KHLANG-DEMO</b></header><div className="status-line"><i className="done" /><i className="done" /><i /><i /></div><div className="status-labels"><span><b>Order Received</b><small>Demo status</small></span><span><b>Preparing</b><small>Current status</small></span><span><b>In Transit</b><small>Pending</small></span><span><b>Delivered</b><small>Pending</small></span></div><p>This demo does not connect to a shipping carrier or order database.</p></div>}</div>;
}

function Contact() {
  const [open, setOpen] = useState(0);
  const faq = [["How much does each product cost?", `${productPrices}. KHLANG packaging is included.`], ["How do shipping and returns work?", "The shipping and returns policy is pending."], ["Will my wish be published?", "Your wish stays private. This demo does not send or publish it."]];
  return <div className="contact-page inner-page"><PageTitle eyebrow="Contact & FAQ" title="Get in Touch" text="Find contact details and answers to common questions." /><div className="contact-grid"><aside><h2>Contact KHLANG</h2><div><a href="https://www.instagram.com/khlang.bkk/">Instagram · @khlang.bkk</a><a href="https://www.facebook.com/Khlang.bkk">Facebook · Khlang.bkk</a></div></aside><section><h2>Frequently Asked Questions</h2>{faq.map(([q, a], i) => <div className="faq" key={q}><button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}><b>{q}</b><Icon name={open === i ? "minus" : "plus"} /></button>{open === i && <p>{a}</p>}</div>)}</section></div></div>;
}

function PageTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <header className="page-title"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{text}</p></header>;
}

function Footer({ navigate }: { navigate: (p: Page) => void }) {
  return <footer><div className="footer-main"><div className="footer-brand"><img src="/assets/khlang-logo-gold.png" alt="KHLANG" /><p>A little light for meaningful intentions.</p></div><div><b>Explore</b><button onClick={() => navigate("shop")}>Products</button><button onClick={() => navigate("guide")}>Candle Guide</button><button onClick={() => navigate("rituals")}>Rituals</button><button onClick={() => navigate("about")}>About Us</button></div><div><b>Customer Service</b><button onClick={() => navigate("contact")}>Frequently Asked Questions</button><button onClick={() => navigate("track")}>Track Order</button><button onClick={() => navigate("contact")}>Shipping & Returns</button><button onClick={() => navigate("contact")}>Contact Us</button></div></div><div className="footer-bottom"><span>© 2026 KHLANG · Prototype</span></div></footer>;
}

export default App;
