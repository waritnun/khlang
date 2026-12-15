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
  deityCn: string;
  blessing: string;
  deityImage: string;
};
type CandleFormat = "เทียนเดี่ยว" | "เทียนคู่";
type ProductKind = "single" | "pair" | "water";
type CartItem = { id: string; candle: Candle | null; qty: number; wish: string; format: CandleFormat | "น้ำมนต์" };
const pages: Page[] = ["home", "shop", "product", "guide", "rituals", "about", "cart", "checkout", "track", "contact"];
const CART_KEY = "khlang-demo-cart";

const candles: Candle[] = [
  { id: "pink", color: "ชมพูดอกบัว", name: "เทียนดอกบัวสีชมพู", meaning: "ความรัก", description: "เทียนสีชมพูประจำองค์เย่ว์เหล่า ผู้เฒ่าจันทรา", occasion: "สำหรับการตั้งเจตนาเรื่องความรัก", hex: "#e9a3b5", pale: "#f6dfe4", price: "฿279", stock: "รอยืนยัน", image: "/assets/candle-pink.png", deity: "เย่ว์เหล่า (ผู้เฒ่าจันทรา)", deityCn: "月下老人", blessing: "ความรัก", deityImage: "/assets/deity-pink.jpg" },
  { id: "green", color: "เขียวหยก", name: "เทียนดอกบัวสีเขียว", meaning: "สุขภาพ", description: "เทียนสีเขียวประจำองค์พระไภษัชยคุรุพุทธเจ้า", occasion: "สำหรับการตั้งเจตนาเรื่องสุขภาพ", hex: "#82b86d", pale: "#e0eddb", price: "฿279", stock: "รอยืนยัน", image: "/assets/candle-green.png", deity: "พระไภษัชยคุรุพุทธเจ้า", deityCn: "藥師佛", blessing: "สุขภาพ", deityImage: "/assets/deity-green.jpg" },
  { id: "white", color: "ขาวงาช้าง", name: "เทียนดอกบัวสีขาว", meaning: "ล้างความไม่บริสุทธิ์", description: "เทียนสีขาวประจำองค์พระโพธิสัตว์กวนอิมปางพันกร", occasion: "สำหรับการตั้งเจตนาเพื่อล้างความไม่บริสุทธิ์", hex: "#d8d5c5", pale: "#f3f1e9", price: "฿279", stock: "รอยืนยัน", image: "/assets/candle-white.png", deity: "พระโพธิสัตว์กวนอิมปางพันกร", deityCn: "千手觀音", blessing: "ล้างความไม่บริสุทธิ์", deityImage: "/assets/deity-white.jpg" },
  { id: "yellow", color: "เหลืองมงคล", name: "เทียนดอกบัวสีเหลือง", meaning: "โชคลาภ", description: "เทียนสีเหลืองประจำองค์ไฉ่ซิงเอี๊ยปางบู๊ (จ้าวกงหมิง)", occasion: "สำหรับการตั้งเจตนาเรื่องโชคลาภ", hex: "#e5dc3d", pale: "#f3f0c6", price: "฿279", stock: "รอยืนยัน", image: "/assets/candle-yellow.png", deity: "ไฉ่ซิงเอี๊ยปางบู๊ (จ้าวกงหมิง)", deityCn: "武財神爺趙公明", blessing: "โชคลาภ", deityImage: "/assets/deity-yellow.jpg" },
  { id: "orange", color: "ส้มทอง", name: "เทียนดอกบัวสีส้ม", meaning: "ป้องกันภัย", description: "เทียนสีส้มประจำองค์พระเวทโพธิสัตว์ (เหวยถัว)", occasion: "สำหรับการตั้งเจตนาเรื่องการป้องกันภัย", hex: "#e59b18", pale: "#f4e3c5", price: "฿279", stock: "รอยืนยัน", image: "/assets/candle-orange.png", deity: "พระเวทโพธิสัตว์ (เหวยถัว)", deityCn: "韋馱菩薩", blessing: "ป้องกันภัย", deityImage: "/assets/deity-orange.jpg" },
  { id: "purple", color: "ม่วงอเมทิสต์", name: "เทียนดอกบัวสีม่วง", meaning: "ความสุข", description: "เทียนสีม่วงประจำองค์พระเมตไตรย (หมีเล่อ)", occasion: "สำหรับการตั้งเจตนาเรื่องความสุข", hex: "#a957bd", pale: "#eadcf0", price: "฿279", stock: "รอยืนยัน", image: "/assets/candle-purple.png", deity: "พระเมตไตรย (หมีเล่อ)", deityCn: "彌勒佛", blessing: "ความสุข", deityImage: "/assets/deity-purple.jpg" },
  { id: "blue", color: "ฟ้าอ่อน", name: "เทียนดอกบัวสีฟ้า", meaning: "การเรียน", description: "เทียนสีฟ้าประจำองค์พระมัญชุศรีโพธิสัตว์", occasion: "สำหรับการตั้งเจตนาเรื่องการเรียน", hex: "#8abbd6", pale: "#dceaf1", price: "฿279", stock: "รอยืนยัน", image: "/assets/candle-blue.png", deity: "พระมัญชุศรีโพธิสัตว์", deityCn: "文殊菩薩", blessing: "การเรียน", deityImage: "/assets/deity-blue.jpg" },
  { id: "red", color: "แดงมงคล", name: "เทียนดอกบัวสีแดง", meaning: "การงาน", description: "เทียนสีแดงประจำองค์พระสมันตภัทรโพธิสัตว์ (ผู่เสียน)", occasion: "สำหรับการตั้งเจตนาเรื่องการงาน", hex: "#cb4439", pale: "#f0d7d2", price: "฿279", stock: "รอยืนยัน", image: "/assets/candle-red.png", deity: "พระสมันตภัทรโพธิสัตว์ (ผู่เสียน)", deityCn: "普賢菩薩", blessing: "การงาน", deityImage: "/assets/deity-red.jpg" },
];

const products: { id: ProductKind; name: string; category: string; note: string; price: string }[] = [
  { id: "single", name: "เทียนอธิษฐานเดี่ยว", category: "เทียนเดี่ยว", note: "เทียน 1 ชิ้น เลือกสีและบันทึกคำอธิษฐาน", price: "฿279" },
  { id: "pair", name: "เทียนคู่แห่งคำมั่น", category: "เทียนคู่", note: "เทียน 2 ชิ้น สำหรับสองเจตนาที่เดินทางร่วมกัน", price: "฿333" },
  { id: "water", name: "น้ำมนต์ขลัง", category: "น้ำมนต์", note: "รายละเอียดแหล่งที่มาอยู่ระหว่างยืนยัน", price: "฿299" },
];

const SINGLE_CANDLE_PRICE = 279;
const CANDLE_PAIR_PRICE = 333;
const formatBaht = (value: number) => `฿${value.toLocaleString("th-TH")}`;
const cartItemTotal = (item: CartItem) => (item.format === "น้ำมนต์" ? 299 : item.format === "เทียนคู่" ? CANDLE_PAIR_PRICE : SINGLE_CANDLE_PRICE) * item.qty;
const lineName = (item: CartItem) => item.candle?.name ?? "น้ำมนต์ขลัง";

function restoreCart(): CartItem[] {
  try {
    const stored: unknown = JSON.parse(sessionStorage.getItem(CART_KEY) ?? "[]");
    if (!Array.isArray(stored)) return [];
    return stored.flatMap<CartItem>((line) => {
      if (!line || typeof line.id !== "string" || !Number.isSafeInteger(line.qty) || line.qty < 1) return [];
      if (line.format === "น้ำมนต์") return [{ id: line.id, qty: line.qty, candle: null, wish: "", format: line.format }];
      const candle = candles.find((entry) => entry.id === line.candle?.id);
      if (!candle || (line.format !== "เทียนเดี่ยว" && line.format !== "เทียนคู่")) return [];
      const wish = typeof line.wish === "string" ? line.wish.slice(0, 180) : "";
      return [{ id: line.id, qty: line.qty, candle, wish, format: line.format }];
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
  const [format, setFormat] = useState<CandleFormat>("เทียนเดี่ยว");
  const [kind, setKind] = useState<ProductKind>("single");
  const [filter, setFilter] = useState("ทั้งหมด");
  const [query, setQuery] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [cartLoaded, setCartLoaded] = useState(false);

  useEffect(() => {
    const readLocation = () => {
      const [target, product, color] = window.location.hash.slice(1).split("/");
      const next = pages.find((entry) => entry === target) ?? "home";
      if (next === "product") {
        const nextKind = products.find((entry) => entry.id === product)?.id ?? "single";
        setKind(nextKind);
        setFormat(nextKind === "pair" ? "เทียนคู่" : "เทียนเดี่ยว");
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
      setKind(product);
      setFormat(product === "pair" ? "เทียนคู่" : "เทียนเดี่ยว");
      setSelected(candle);
    }
    if (window.location.hash !== `#${hash}`) window.location.hash = hash;
    setPage(next);
    setMenu(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const openProduct = (product: ProductKind, candle?: Candle) => navigate("product", product, candle);
  const addToCart = (qty = 1, destination: "cart" | "checkout" = "cart", product: ProductKind = kind) => {
    const item: CartItem = {
      id: globalThis.crypto.randomUUID(),
      candle: product === "water" ? null : selected,
      qty,
      wish: product === "water" ? "" : wish.trim(),
      format: product === "water" ? "น้ำมนต์" : product === "pair" ? "เทียนคู่" : "เทียนเดี่ยว",
    };
    setCart((items) => {
      const match = items.find((line) => line.candle?.id === item.candle?.id && line.format === item.format && line.wish === item.wish);
      return match ? items.map((line) => line.id === match.id ? { ...line, qty: line.qty + item.qty } : line) : [...items, item];
    });
    setWish("");
    navigate(destination);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="site-shell">
      <Header page={page} navigate={navigate} cartCount={cartCount} menu={menu} setMenu={setMenu} onSearch={() => { setFilter("ทั้งหมด"); navigate("shop"); requestAnimationFrame(() => document.getElementById("shop-search")?.focus()); }} />
      <main>
        {page === "home" && <Home selected={selected} setSelected={setSelected} navigate={navigate} wish={wish} setWish={setWish} openProduct={openProduct} />}
        {page === "shop" && <Shop filter={filter} setFilter={setFilter} query={query} setQuery={setQuery} openProduct={openProduct} />}
        {page === "product" && (kind === "water"
          ? <WaterProduct addToCart={(qty) => addToCart(qty, "cart", "water")} />
          : <Product selected={selected} setSelected={setSelected} wish={wish} setWish={setWish} format={format} setFormat={setFormat} addToCart={(qty, destination) => addToCart(qty, destination, format === "เทียนคู่" ? "pair" : "single")} />)}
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
  const nav: [string, Page][] = [["หน้าแรก", "home"], ["เลือกซื้อ", "shop"], ["คู่มือสีเทียน", "guide"], ["พิธีและเรื่องราว", "rituals"], ["เรื่องของเรา", "about"], ["ติดต่อ", "contact"]];
  return <header className="header">
    <button className="brand" onClick={() => navigate("home")} aria-label="KHLANG home"><img src="/assets/khlang-logo-brown.png" alt="KHLANG" /></button>
    <nav className={menu ? "nav open" : "nav"} aria-label="เมนูหลัก">
      {nav.map(([label, target]) => <button className={page === target ? "active" : ""} aria-current={page === target ? "page" : undefined} onClick={() => navigate(target)} key={target}>{label}</button>)}
      <button className="mobile-only" onClick={() => navigate("track")}>ติดตามคำสั่งซื้อ</button>
    </nav>
    <div className="actions">
      <button aria-label="ค้นหา" onClick={onSearch}><Icon name="search" /></button>
      <button className="bag" onClick={() => navigate("cart")} aria-label={`ตะกร้า ${cartCount} รายการ`}><Icon name="bag" />{cartCount > 0 && <b>{cartCount}</b>}</button>
      <button className="menu" onClick={() => setMenu(!menu)} aria-label={menu ? "ปิดเมนู" : "เปิดเมนู"} aria-expanded={menu}><Icon name={menu ? "close" : "menu"} /></button>
    </div>
  </header>;
}

function Home({ selected, setSelected, navigate, wish, setWish, openProduct }: { selected: Candle; setSelected: (c: Candle) => void; navigate: (p: Page) => void; wish: string; setWish: (s: string) => void; openProduct: (kind: ProductKind, candle?: Candle) => void }) {
  return <>
    <section className="hero">
      <div className="cloud cloud-a" /><div className="cloud cloud-b" />
      <img className="hero-lotus" src="/assets/khlang-lotus.png" alt="" />
      <div className="hero-copy reveal" key={selected.id}>
        <p className="eyebrow">KHLANG · ขลัง — sacred intentions</p>
        <h1>จุดแสง<br />ให้ความหมาย</h1>
        <p className="selected-name">{selected.name}</p>
        <h2>{selected.meaning}</h2>
        <div className="deity-signature"><img src={selected.deityImage} alt={selected.deity} /><span><small>เทพประจำสี · {selected.deityCn}</small><b>{selected.deity}</b></span></div>
        <p className="lead">{selected.description}</p>
        <p className="occasion"><span>เหมาะสำหรับ</span> {selected.occasion}</p>
        <div className="hero-cta"><button className="btn primary" onClick={() => navigate("product")}>เลือกเทียนนี้ <Icon name="arrow" /></button><button className="text-link" onClick={() => navigate("guide")}>ค้นพบความหมาย</button></div>
      </div>
      <div className="hero-visual">
        <span className="orbit-word">ตั้งจิต · อธิษฐาน · จุดแสง</span>
        <div className="glow" style={{ background: selected.hex }} />
        <CandleVisual candle={selected} />
        <img className="lotus-small" src="/assets/khlang-lotus.png" alt="" />
      </div>
      <div className="swatch-panel">
        <span>เลือกสีแห่งเจตนา</span>
        <div className="swatches">{candles.map((c) => <button key={c.id} className={selected.id === c.id ? "swatch active" : "swatch"} style={{ "--swatch": c.hex } as React.CSSProperties} onClick={() => setSelected(c)} aria-label={c.color}><i /><small>{c.color}</small></button>)}</div>
        <div className="availability"><span>{selected.price} <small>ต่อชิ้น</small></span><span className="dot" /> {selected.stock}</div>
      </div>
    </section>
    <IntentionSection setSelected={setSelected} navigate={navigate} />
    <Collection navigate={navigate} openProduct={openProduct} />
    <section className="ritual-preview section-pad">
      <div className="ritual-art"><img src="/assets/khlang-box.png" alt="บรรจุภัณฑ์ KHLANG ลายดอกบัว" /><img className="calligraphy" src="/assets/blessing-health.png" alt="อักษรจีนมงคล" /></div>
      <div className="editorial-copy"><p className="eyebrow">The sacred ritual · พิธีแห่งเจตนา</p><h2>เบื้องหลังทุกแสง<br />คือความหมายที่ตั้งไว้</h2><p>ขลังได้รับแรงบันดาลใจจากวัฒนธรรมไทย–จีนและสุนทรียะของพิธีมงคล</p><button className="text-link" onClick={() => navigate("rituals")}>อ่านเรื่องราวของพิธี <Icon name="arrow" /></button></div>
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
  return <section className="section-pad intentions"><header className="section-heading"><div><p className="eyebrow">Find your intention</p><h2>เจตนาของคุณ<br />เริ่มจากสีใด</h2></div><p>เลือกจากความรู้สึกในวันนี้ แล้วทำความรู้จักความหมายของแต่ละสีอย่างค่อยเป็นค่อยไป</p></header>
    <div className="intention-grid">{candles.map((c, i) => <article className="intention-card" key={c.id} style={{ "--card-bg": c.pale } as React.CSSProperties}>
      <span className="num">{String(i + 1).padStart(2, "0")}</span><CandleVisual candle={c} small /><div><p>{c.color} · {c.deityCn}</p><h3>{c.meaning}</h3><small className="card-deity">{c.deity}</small><button onClick={() => { setSelected(c); navigate("guide"); }}>สำรวจความหมาย <Icon name="arrow" /></button></div>
    </article>)}</div>
  </section>;
}

function Collection({ navigate, openProduct }: { navigate: (p: Page) => void; openProduct: (kind: ProductKind) => void }) {
  return <section className="collection section-pad"><header className="center-heading"><p className="eyebrow">The sacred collection</p><h2>ของขวัญแด่ทุกความตั้งใจ</h2><p>เทียนเดี่ยว 279 บาท · เทียนคู่ 333 บาท · น้ำมนต์ขลัง 299 บาท</p></header>
    <div className="product-grid">{products.map((p, i) => <article className="product-card" key={p.id}>
      <div className="product-image">{i === 3 ? <img src="/assets/khlang-box.png" alt={p.name} /> : i === 2 ? <div className="holy-water"><img src="/assets/khlang-logo-gold.png" alt="" /></div> : <div className={i === 1 ? "pair" : ""}><CandleVisual candle={candles[i]} small />{i === 1 && <CandleVisual candle={candles[0]} small />}</div>}<span className="stock">รอยืนยันสต็อก</span></div>
      <p>{p.category}</p><h3>{p.name}</h3><small className={p.id === "pair" ? "single-line-note" : undefined}>{p.note}</small><div className="product-bottom"><b>{p.price}</b><button onClick={() => openProduct(p.id)}>ดูรายละเอียด <Icon name="arrow" /></button></div>
    </article>)}</div><button className="btn outline center" onClick={() => navigate("shop")}>ชมสินค้าทั้งหมด</button>
  </section>;
}

function WishSection({ wish, setWish, selected, setSelected, addToCart }: { wish: string; setWish: (v: string) => void; selected: Candle; setSelected: (c: Candle) => void; addToCart: () => void }) {
  return <section className="wish section-pad">
    <img className="wish-lotus" src="/assets/khlang-lotus.png" alt="" />
    <div className="wish-intro"><p className="eyebrow">Make a wish · ฝากความตั้งใจ</p><h2>เขียนถ้อยคำ<br />ที่อยากรักษาไว้</h2><p>คำอธิษฐานนี้เก็บไว้ในอุปกรณ์ของคุณสำหรับการสั่งซื้อต้นแบบ และจะไม่ถูกเผยแพร่ต่อสาธารณะ</p></div>
    <div className="wish-card"><div className="seal">ขลัง</div><label htmlFor="wish">คำอธิษฐานหรือคำมั่นของฉัน</label><textarea id="wish" maxLength={180} value={wish} onChange={(e) => setWish(e.target.value)} placeholder="ขอให้ฉันได้รักษาความตั้งใจว่า…" /><span className="counter">{wish.length}/180</span><div className="wish-select"><span>จับคู่กับ</span><select value={selected.id} onChange={(e) => setSelected(candles.find((c) => c.id === e.target.value) || candles[0])}>{candles.map((c) => <option value={c.id} key={c.id}>{c.color}</option>)}</select></div><div className="wish-preview"><span>ตัวอย่างคำตั้งใจ</span><p>{wish || "ถ้อยคำของคุณจะปรากฏที่นี่"}</p></div><button className="btn primary" onClick={() => addToCart()}>ไปยังเทียนที่เลือก <Icon name="arrow" /></button></div>
  </section>;
}

function StoryPreview({ navigate }: { navigate: (p: Page) => void }) {
  return <section className="story-preview section-pad"><div className="story-frame"><img src="/assets/khlang-box.png" alt="บรรจุภัณฑ์ KHLANG" /><span>THAI–CHINESE<br />SPIRITUAL<br />AESTHETICS</span></div><div><p className="eyebrow">Our story · เรื่องของขลัง</p><h2>เมื่อความเชื่อ<br />พบกับการออกแบบร่วมสมัย</h2><p>ขลังคือพื้นที่ที่ความทรงจำทางวัฒนธรรม ดอกบัว อักษรมงคล และการตั้งเจตนา ถูกเล่าผ่านวัตถุที่อ่อนโยนและร่วมสมัย</p><button className="text-link" onClick={() => navigate("about")}>รู้จักขลังให้มากขึ้น <Icon name="arrow" /></button></div></section>;
}

function Knowledge({ navigate }: { navigate: (p: Page) => void }) {
  const items = [["01", "ความหมายของสี", "เรียนรู้บริบทและเจตนาของสีเทียนแต่ละเฉด"], ["02", "การใช้เทียนอย่างปลอดภัย", "เตรียมพื้นที่ จุดเทียน และดับเทียนด้วยความระมัดระวัง"], ["03", "พิธีปิดผนึกเทียน", "เนื้อหาขั้นตอนอย่างเป็นทางการอยู่ระหว่างการยืนยัน"], ["04", "คำถามที่พบบ่อย", "คำตอบเรื่องสินค้า การจัดส่ง และการดูแล"]];
  return <section className="knowledge section-pad"><header><p className="eyebrow">Spiritual knowledge</p><h2>พื้นที่เรียนรู้<br />อย่างเคารพและเข้าใจ</h2></header><div>{items.map(([n, title, desc]) => <button key={n} onClick={() => navigate(n === "04" ? "contact" : "guide")}><span>{n}</span><b>{title}</b><p>{desc}</p><Icon name="arrow" /></button>)}</div></section>;
}

function Shop({ filter, setFilter, query, setQuery, openProduct }: { filter: string; setFilter: (v: string) => void; query: string; setQuery: (value: string) => void; openProduct: (kind: ProductKind, candle?: Candle) => void }) {
  const cats = ["ทั้งหมด", "เทียนเดี่ยว", "เทียนคู่", "น้ำมนต์"];
  const search = query.trim().normalize().toLocaleLowerCase("th");
  const matches = (value: string) => value.normalize().toLocaleLowerCase("th").includes(search);
  const matchesCandle = (candle: Candle) => matches([candle.name, candle.color, candle.meaning, candle.deity, candle.id].join(" "));
  const visible = products.filter((product) => (filter === "ทั้งหมด" || product.category === filter) &&
    (!search || matches([product.name, product.category, product.note].join(" "))));
  const candleResults = search && filter !== "น้ำมนต์" ? candles.filter(matchesCandle) : [];
  return <div className="inner-page shop-page"><PageTitle eyebrow="Sacred collection" title="เลือกสิ่งที่ตรงกับเจตนา" text="เทียนเดี่ยว 279 บาท เทียนคู่ 333 บาท และน้ำมนต์ขลัง 299 บาท" />
    <label className="shop-search" htmlFor="shop-search">ค้นหาสินค้า<input id="shop-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ชื่อสินค้า สี หรือเจตนา" /></label>
    <div className="filters">{cats.map((c) => <button className={filter === c ? "active" : ""} aria-pressed={filter === c} onClick={() => setFilter(c)} key={c}>{c}</button>)}</div>
    <div className="shop-grid">
      {visible.map((product) => (
        <article key={product.id}>
          <div>
            {product.id === "water" ? <WaterVisual /> : (
              <div className={product.id === "pair" ? "shop-candle-pair" : undefined}>
                <CandleVisual candle={candles[0]} small />
                {product.id === "pair" && <CandleVisual candle={candles[1]} small />}
              </div>
            )}
          </div>
          <span>{product.category}</span><h3>{product.name}</h3><p>{product.note}</p><b>{product.price}</b>
          <button onClick={() => openProduct(product.id)}>เลือกสินค้า <Icon name="arrow" /></button>
        </article>
      ))}
      {candleResults.map((candle) => (
        <article key={candle.id}>
          <div><CandleVisual candle={candle} small /></div><span>{candle.color}</span><h3>{candle.name}</h3><p>{candle.meaning}</p>
          <b>{filter === "เทียนคู่" ? formatBaht(CANDLE_PAIR_PRICE) : candle.price}</b>
          <button onClick={() => openProduct(filter === "เทียนคู่" ? "pair" : "single", candle)}>เลือกสินค้า <Icon name="arrow" /></button>
        </article>
      ))}
    </div>
    {!visible.length && !candleResults.length && <p role="status">ไม่พบสินค้าที่ตรงกับการค้นหา</p>}
  </div>;
}

function WaterVisual() {
  return <div className="holy-water"><img src="/assets/khlang-logo-gold.png" alt="" /></div>;
}

function WaterProduct({ addToCart }: { addToCart: (qty: number) => void }) {
  const [qty, setQty] = useState(1);
  return <div className="product-page inner-page">
    <div className="gallery"><WaterVisual /></div>
    <div className="product-info"><h1>น้ำมนต์ขลัง</h1><p>รายละเอียดแหล่งที่มาและวิธีใช้ยังไม่เผยแพร่</p>
      <div className="price">฿299</div>
      <div className="purchase"><Quantity qty={qty} change={(delta) => setQty((value) => Math.max(1, value + delta))} /><button className="btn primary" onClick={() => addToCart(qty)}>เพิ่มลงตะกร้า</button></div>
    </div>
  </div>;
}

function Quantity({ qty, change }: { qty: number; change: (delta: number) => void }) {
  return <div className="quantity">
    <button type="button" aria-label="ลดจำนวน" disabled={qty <= 1} onClick={() => change(-1)}><Icon name="minus" /></button>
    <span aria-live="polite">{qty}</span>
    <button type="button" aria-label="เพิ่มจำนวน" onClick={() => change(1)}><Icon name="plus" /></button>
  </div>;
}

function Product({ selected, setSelected, wish, setWish, format, setFormat, addToCart }: { selected: Candle; setSelected: (c: Candle) => void; wish: string; setWish: (v: string) => void; format: CandleFormat; setFormat: (v: CandleFormat) => void; addToCart: (qty: number, destination: "cart" | "checkout") => void }) {
  const [qty, setQty] = useState(1);
  return <div className="product-page inner-page"><div className="gallery"><span>ภาพจำลองสินค้า · Prototype</span><div className="glow" style={{ background: selected.hex }} /><CandleVisual candle={selected} /></div>
    <div className="product-info"><p className="eyebrow">Candle of intention</p><h1>{selected.name}</h1><h2>{selected.meaning}</h2><div className="deity-signature product-deity"><img src={selected.deityImage} alt={selected.deity} /><span><small>{selected.deityCn}</small><b>{selected.deity}</b></span></div><p>{selected.description}</p><div className="price">{format === "เทียนคู่" ? "฿333" : "฿279"}<small>{format === "เทียนคู่" ? "ราคาเทียนคู่ 2 ชิ้น" : "ราคาเทียนเดี่ยว 1 ชิ้น"}</small></div>
      <fieldset><legend>เลือกสี · {selected.color}</legend><div className="swatches">{candles.map((c) => <button key={c.id} className={selected.id === c.id ? "swatch active" : "swatch"} style={{ "--swatch": c.hex } as React.CSSProperties} onClick={() => setSelected(c)} aria-label={c.color}><i /></button>)}</div></fieldset>
      <fieldset><legend>รูปแบบสินค้า</legend><div className="segmented">{(["เทียนเดี่ยว", "เทียนคู่"] as const).map((v) => <button className={format === v ? "active" : ""} onClick={() => setFormat(v)} key={v}>{v}</button>)}</div></fieldset>
      <label className="wish-label">คำอธิษฐานส่วนตัว <span>{wish.length}/180</span><textarea maxLength={180} value={wish} onChange={(e) => setWish(e.target.value)} placeholder="เขียนคำตั้งใจของคุณ (ไม่บังคับ)" /></label>
      <div className="gift-option included"><span><b>รวมบรรจุภัณฑ์ KHLANG ฟรี</b><small>บรรจุภัณฑ์แถมไปพร้อมสินค้า ไม่มีค่าใช้จ่ายเพิ่มเติม</small></span></div>
      <div className="purchase"><Quantity qty={qty} change={(delta) => setQty((value) => Math.max(1, value + delta))} /><button className="btn primary" onClick={() => addToCart(qty, "cart")}>เพิ่มลงตะกร้า</button></div>
      <button className="btn outline full" onClick={() => addToCart(qty, "checkout")}>ซื้อทันที · Prototype</button><p className="disclaimer">ความหมายของสีเป็นเนื้อหาตัวอย่างเพื่อการออกแบบ ไม่ใช่คำรับรองผลลัพธ์ทางจิตวิญญาณ</p>
    </div></div>;
}

function Guide({ selected, setSelected, navigate }: { selected: Candle; setSelected: (c: Candle) => void; navigate: (p: Page) => void }) {
  return <div className="guide-page inner-page"><PageTitle eyebrow="Candle guide" title="สีหนึ่งเฉด ความหมายหนึ่งบท" text="เลือกสีเพื่อสำรวจความหมายของเทียนแต่ละเฉด" />
    <div className="guide-stage" style={{ "--guide": selected.pale } as React.CSSProperties}><div><CandleVisual candle={selected} /></div><div><p className="eyebrow">{selected.color}</p><h2>{selected.meaning}</h2><div className="deity-signature guide-deity"><img src={selected.deityImage} alt={selected.deity} /><span><small>{selected.deityCn}</small><b>{selected.deity}</b></span></div><p>{selected.description}</p><dl><div><dt>เจตนาที่สัมพันธ์กับสี</dt><dd>{selected.occasion}</dd></div><div><dt>วิธีใช้เบื้องต้น</dt><dd>วางเทียนบนพื้นผิวทนความร้อน ห่างจากวัสดุไวไฟ และไม่ปล่อยทิ้งไว้โดยไม่มีผู้ดูแล</dd></div></dl><button className="btn primary" onClick={() => navigate("product")}>เลือกเทียนสีนี้</button></div></div>
    <div className="guide-tabs">{candles.map((c) => <button className={c.id === selected.id ? "active" : ""} onClick={() => setSelected(c)} key={c.id}><i style={{ background: c.hex }} /><span>{c.color} · {c.deityCn}</span><b>{c.meaning}</b><small>{c.deity}</small></button>)}</div>
    <div className="safe-note"><b>พิธีปิดผนึกเทียน</b><p>รายละเอียดพิธีปิดผนึกเทียนยังไม่เผยแพร่</p></div>
  </div>;
}

function Rituals() {
  return <div className="ritual-page inner-page"><PageTitle eyebrow="Rituals & ceremonies" title="ร่องรอยของพิธี ในภาษาร่วมสมัย" text="สำรวจความหมายของอักษรมงคล ดอกบัว และแสงเทียน" />
    <div className="ritual-hero"><img src="/assets/blessing-wealth.png" alt="อักษรจีนมงคล" /><div><span>01 / ORIGIN</span><h2>อักษรมงคล<br />ดอกบัว และแสงเทียน</h2><p>อักษรจีนมงคลเป็นองค์ประกอบทางศิลป์ที่ใช้คู่กับดอกบัวและแสงเทียน</p></div></div>
    <div className="ritual-chapters"><article><span>02</span><h3>การปลุกเสก</h3><p>รายละเอียดการปลุกเสกยังไม่เผยแพร่</p></article><article><span>03</span><h3>ที่มาของน้ำมนต์</h3><p>รอข้อมูลแหล่งที่มา ความสำคัญ และคำแนะนำการใช้อย่างถูกต้อง</p></article><article><span>04</span><h3>การตั้งเจตนา</h3><p>ผู้ใช้สามารถเขียนคำมั่นส่วนตัว โดยไม่มีการเผยแพร่ต่อสาธารณะโดยไม่ได้รับอนุญาต</p></article></div>
    <div className="video-placeholder"><p>วิดีโอพิธียังไม่เผยแพร่</p></div>
  </div>;
}

function About() {
  return <div className="about-page inner-page"><PageTitle eyebrow="Our story" title="ขลัง — ความหมายที่สัมผัสได้" text="แบรนด์วัตถุแห่งเจตนาที่นำสุนทรียะไทย–จีนมาพบกับการออกแบบร่วมสมัย" />
    <section><div className="about-image"><img src="/assets/khlang-box.png" alt="กล่อง KHLANG ลายดอกบัว" /></div><div><p className="eyebrow">Brand philosophy</p><h2>ไม่ใช่เพียงแสงเทียน<br />แต่คือช่วงเวลาที่เราหยุดฟังหัวใจ</h2><p>KHLANG นำดอกบัว โทนชมพู–หยก อักษรมงคล และเส้นสายแบบพิธีการมาใช้ในการออกแบบ</p></div></section>
    <div className="values"><article><span>01</span><h3>เคารพรากวัฒนธรรม</h3><p>เล่าเรื่องอย่างระมัดระวัง ไม่สร้างคำอ้างหรือคำสอนขึ้นเอง</p></article><article><span>02</span><h3>ออกแบบอย่างอ่อนโยน</h3><p>สร้างประสบการณ์ที่สงบ สวยงาม และเข้าถึงง่าย</p></article><article><span>03</span><h3>ให้เจตนาเป็นของคุณ</h3><p>ความหมายส่วนตัวอยู่กับผู้ใช้และไม่ถูกเผยแพร่โดยพลการ</p></article></div>
  </div>;
}

function Cart({ cart, setCart, navigate }: { cart: CartItem[]; setCart: React.Dispatch<React.SetStateAction<CartItem[]>>; navigate: (p: Page) => void }) {
  const update = (id: string, n: number) => setCart((all) => all.map((x) => x.id === id ? { ...x, qty: Math.max(1, x.qty + n) } : x));
  const total = cart.reduce((sum, item) => sum + cartItemTotal(item), 0);
  return <div className="cart-page inner-page"><PageTitle eyebrow="Your selection" title="ตะกร้าของคุณ" text={`${cart.reduce((count, item) => count + item.qty, 0)} รายการ · เทียนเดี่ยว 279 บาท · เทียนคู่ 333 บาท`} />
    {cart.length === 0 ? <div className="empty"><img src="/assets/khlang-lotus.png" alt="" /><h2>ยังไม่มีแสงเทียนในตะกร้า</h2><button className="btn primary" onClick={() => navigate("shop")}>เลือกชมสินค้า</button></div> :
    <div className="cart-layout"><div>{cart.map((item) => <article className="cart-item" key={item.id}><div>{item.candle ? <CandleVisual candle={item.candle} small /> : <WaterVisual />}</div><section><span>{item.format}{item.candle && ` · ${item.candle.color}`}</span><h3>{lineName(item)}</h3>{item.wish && <p>“{item.wish}”</p>}<small>รวมบรรจุภัณฑ์ KHLANG ฟรี</small><Quantity qty={item.qty} change={(delta) => update(item.id, delta)} /></section><b>{formatBaht(cartItemTotal(item))}</b><button className="remove" onClick={() => setCart((all) => all.filter((x) => x.id !== item.id))} aria-label="ลบสินค้า"><Icon name="trash" /></button></article>)}</div>
      <aside><h3>สรุปคำสั่งซื้อ</h3><div><span>ยอดรวมสินค้า</span><b>{formatBaht(total)}</b></div><div><span>ค่าจัดส่ง</span><b>คำนวณภายหลัง</b></div><hr /><div><span>ยอดรวม</span><b>{formatBaht(total)}</b></div><p>ยอดรวมยังไม่รวมค่าจัดส่ง ระบบต้นแบบนี้ยังไม่มีการตัดสต็อกหรือชำระเงินจริง</p><button className="btn primary full" onClick={() => navigate("checkout")}>ไปยังขั้นตอนจัดส่ง</button></aside>
    </div>}
  </div>;
}

function Checkout({ cart, navigate, confirmed, confirm }: { cart: CartItem[]; navigate: (p: Page) => void; confirmed: boolean; confirm: () => void }) {
  const total = cart.reduce((sum, item) => sum + cartItemTotal(item), 0);
  if (confirmed) return <div className="confirmation inner-page"><div className="seal">ขลัง</div><p className="eyebrow">Prototype order</p><h1>เราได้รับคำขอต้นแบบแล้ว</h1><p>ไม่มีการชำระเงินหรือส่งข้อมูลจริง หมายเลขตัวอย่างคือ <b>KHLANG-DEMO</b></p><button className="btn primary" onClick={() => navigate("track")}>ดูสถานะตัวอย่าง</button></div>;
  if (!cart.length) return <div className="inner-page"><PageTitle eyebrow="Checkout" title="ตะกร้าของคุณยังว่าง" text="เลือกสินค้าก่อนเริ่มการสั่งซื้อตัวอย่าง" /><button className="btn primary" onClick={() => navigate("shop")}>เลือกชมสินค้า</button></div>;
  return <div className="checkout-page inner-page"><PageTitle eyebrow="Checkout · Prototype" title="ข้อมูลการจัดส่ง" text="แบบฟอร์มนี้เป็นเพียงส่วนติดต่อผู้ใช้ ไม่มีการส่ง บันทึก หรือชำระเงินจริง" /><div className="checkout-layout"><form onSubmit={(e) => { e.preventDefault(); confirm(); }}><h2>01 · ข้อมูลผู้รับ</h2><div className="form-grid"><label>ชื่อ–นามสกุล<input required placeholder="ชื่อผู้รับ" /></label><label>โทรศัพท์<input required type="tel" autoComplete="tel" placeholder="0XX XXX XXXX" /></label><label className="wide">อีเมล<input type="email" required placeholder="name@example.com" /></label><label className="wide">ที่อยู่<textarea required placeholder="บ้านเลขที่ ถนน แขวง/ตำบล" /></label><label>จังหวัด<input required /></label><label>รหัสไปรษณีย์<input required inputMode="numeric" pattern="[0-9]{5}" autoComplete="postal-code" /></label></div><h2>02 · การจัดส่ง</h2><label className="radio"><input type="radio" defaultChecked name="shipping" /><span><b>จัดส่งมาตรฐาน</b><small>ราคาและระยะเวลารอยืนยัน</small></span></label><h2>03 · การชำระเงิน</h2><div className="prototype-notice">ระบบชำระเงินจริงยังไม่เชื่อมต่อ · จะไม่มีการเรียกเก็บเงิน</div><button className="btn primary full" disabled={!cart.length}>ยืนยันคำขอต้นแบบ</button></form><aside><h3>คำสั่งซื้อของคุณ</h3>{cart.map((item) => <div className="mini-item" key={item.id}><i style={{ background: item.candle?.hex ?? "var(--gold)" }} /><span>{lineName(item)}<small>{item.format} · จำนวน {item.qty}</small></span><b>{formatBaht(cartItemTotal(item))}</b></div>)}<hr /><div className="total"><span>ยอดรวมสินค้า</span><b>{formatBaht(total)}</b></div><small className="shipping-note">ยังไม่รวมค่าจัดส่ง</small></aside></div></div>;
}

function Tracking() {
  const [number, setNumber] = useState(""); const [searched, setSearched] = useState<"idle" | "found" | "missing">("idle");
  return <div className="tracking-page inner-page"><PageTitle eyebrow="Order tracking · Prototype" title="ติดตามการเดินทางของแสง" text="กรอกหมายเลขคำสั่งซื้อเพื่อตรวจสอบสถานะ" /><form onSubmit={(e) => { e.preventDefault(); setSearched(number.trim().toUpperCase() === "KHLANG-DEMO" ? "found" : "missing"); }}><input required aria-label="หมายเลขคำสั่งซื้อ" value={number} onChange={(e) => { setNumber(e.target.value); setSearched("idle"); }} placeholder="หมายเลขคำสั่งซื้อ" /><button className="btn primary">ตรวจสอบสถานะ</button></form>{searched === "missing" && <p role="status">ไม่พบหมายเลขนี้ ลองใช้ KHLANG-DEMO</p>}{searched === "found" && <div className="status-card" role="status"><header><span>หมายเลขตัวอย่าง</span><b>KHLANG-DEMO</b></header><div className="status-line"><i className="done" /><i className="done" /><i /><i /></div><div className="status-labels"><span><b>รับคำขอแล้ว</b><small>สถานะตัวอย่าง</small></span><span><b>กำลังจัดเตรียม</b><small>สถานะปัจจุบัน</small></span><span><b>ระหว่างจัดส่ง</b><small>รอดำเนินการ</small></span><span><b>ส่งถึงแล้ว</b><small>รอดำเนินการ</small></span></div><p>ระบบนี้ไม่เชื่อมต่อผู้ให้บริการขนส่งหรือฐานข้อมูลจริง</p></div>}</div>;
}

function Contact() {
  const [open, setOpen] = useState(0);
  const faq = [["สินค้าแต่ละรายการราคาเท่าไร", "เทียนเดี่ยวราคา 279 บาท เทียนคู่ราคา 333 บาท และน้ำมนต์ขลังราคา 299 บาท พร้อมบรรจุภัณฑ์ KHLANG ฟรี"], ["จัดส่งและคืนสินค้าอย่างไร", "นโยบายการจัดส่งและคืนสินค้าอยู่ระหว่างรอข้อมูลอย่างเป็นทางการ"], ["คำอธิษฐานของฉันจะถูกเผยแพร่หรือไม่", "ไม่ เว็บไซต์ต้นแบบนี้ไม่ส่งหรือเผยแพร่ข้อความของคุณต่อสาธารณะ"], ["ใช้น้ำมนต์อย่างไร", "คำแนะนำการใช้น้ำมนต์ยังไม่เผยแพร่"]];
  return <div className="contact-page inner-page"><PageTitle eyebrow="Contact & FAQ" title="เราพร้อมรับฟัง" text="ดูช่องทางติดต่อและคำตอบสำหรับคำถามที่พบบ่อย" /><div className="contact-grid"><aside><h2>ติดต่อ KHLANG</h2><p>อีเมล: [รอข้อมูล]</p><p>โทร: [รอข้อมูล]</p><p>LINE: [รอข้อมูล]</p><div><span>Instagram</span><span>TikTok</span><span>Facebook</span></div></aside><section><h2>คำถามที่พบบ่อย</h2>{faq.map(([q, a], i) => <div className="faq" key={q}><button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}><b>{q}</b><Icon name={open === i ? "minus" : "plus"} /></button>{open === i && <p>{a}</p>}</div>)}</section></div></div>;
}

function PageTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <header className="page-title"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{text}</p></header>;
}

function Footer({ navigate }: { navigate: (p: Page) => void }) {
  return <footer><div className="footer-main"><div className="footer-brand"><img src="/assets/khlang-logo-gold.png" alt="KHLANG" /><p>แสงเล็ก ๆ สำหรับความตั้งใจที่มีความหมาย</p></div><div><b>สำรวจ</b><button onClick={() => navigate("shop")}>สินค้า</button><button onClick={() => navigate("guide")}>คู่มือสีเทียน</button><button onClick={() => navigate("rituals")}>พิธีและเรื่องราว</button><button onClick={() => navigate("about")}>เกี่ยวกับเรา</button></div><div><b>บริการลูกค้า</b><button onClick={() => navigate("contact")}>คำถามที่พบบ่อย</button><button onClick={() => navigate("track")}>ติดตามคำสั่งซื้อ</button><button onClick={() => navigate("contact")}>การจัดส่งและคืนสินค้า</button><button onClick={() => navigate("contact")}>ติดต่อเรา</button></div></div><div className="footer-bottom"><span>© 2026 KHLANG · Prototype</span></div></footer>;
}

export default App;
