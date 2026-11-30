"use client";

import { useMemo, useState } from "react";

type Template = {
  id: number;
  title: string;
  category: string;
  people: number;
  price: number;
  tag: string;
  gradient: string;
  symbol: string;
};

const templates: Template[] = [
  { id: 1, title: "Cinematic Portrait", category: "Cinematic", people: 1, price: 49000, tag: "Bestseller", gradient: "linear-gradient(145deg,#402b68,#e09a91)", symbol: "✦" },
  { id: 2, title: "Together Forever", category: "Couple", people: 2, price: 69000, tag: "Popular", gradient: "linear-gradient(145deg,#713d54,#e8a88c)", symbol: "♡" },
  { id: 3, title: "The Main Character", category: "Cinematic", people: 1, price: 59000, tag: "New", gradient: "linear-gradient(145deg,#173c48,#69a9a0)", symbol: "✧" },
  { id: 4, title: "Family Memories", category: "Family", people: 4, price: 99000, tag: "Family", gradient: "linear-gradient(145deg,#5c4b2d,#d9b77a)", symbol: "⌂" },
  { id: 5, title: "Best Friends", category: "Friends", people: 3, price: 79000, tag: "Trending", gradient: "linear-gradient(145deg,#343c72,#a58ed7)", symbol: "✳" },
  { id: 6, title: "Golden Moment", category: "Cinematic", people: 1, price: 49000, tag: "Classic", gradient: "linear-gradient(145deg,#63402a,#d8a45c)", symbol: "☼" },
];

const categories = ["All", "Cinematic", "Couple", "Family", "Friends"];

function formatPrice(price: number) {
  return new Intl.NumberFormat("uz-UZ").format(price) + " so'm";
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selected, setSelected] = useState<Template | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const filtered = useMemo(
    () => activeCategory === "All" ? templates : templates.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">R</span> remotion<span className="brand-ai">.ai</span></a>
        <button className="menu-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menu">☰</button>
        <nav className={mobileMenu ? "nav-links nav-open" : "nav-links"}>
          <a href="#templates" onClick={() => setMobileMenu(false)}>Templates</a>
          <a href="#how" onClick={() => setMobileMenu(false)}>How it works</a>
          <a href="#footer" onClick={() => setMobileMenu(false)}>About</a>
        </nav>
        <a className="nav-cta" href="#templates">Explore templates <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-glow glow-one" />
        <div className="hero-glow glow-two" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> YOUR STORY, REIMAGINED BY AI</div>
          <h1>Make it <span className="gradient-text">personal.</span><br />Make it <em>unforgettable.</em></h1>
          <p className="hero-description">Choose a cinematic template. Add your photos. Let AI put you in the story — with the motion, mood and magic intact.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#templates">Explore templates <span>↗</span></a>
            <a className="text-button" href="#how"><span className="play-icon">▶</span> See how it works</a>
          </div>
          <div className="hero-proof"><div className="avatar-stack"><i>U</i><i>M</i><i>A</i></div><span>Made for your moments</span><span className="proof-divider">·</span><span>Powered by AI</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract cinematic preview">
          <div className="art-orbit orbit-a" /><div className="art-orbit orbit-b" />
          <div className="art-card art-back"><span>YOUR NEXT</span><strong>STORY</strong><small>IS WAITING</small></div>
          <div className="art-card art-front"><div className="art-sun" /><div className="art-silhouette"><i /><b /></div><div className="art-caption"><span>REMOTION ORIGINAL</span><strong>Beyond the frame.</strong></div></div>
          <div className="floating-chip chip-top">✦ AI MOTION</div><div className="floating-chip chip-bottom"><span className="live-dot" /> READY WHEN YOU ARE</div>
        </div>
        <div className="hero-bottom"><span>01 / CREATE SOMETHING REAL</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="catalog section-wrap" id="templates">
        <div className="section-heading">
          <div><div className="eyebrow">THE TEMPLATE COLLECTION</div><h2>Find your <span className="gradient-text">moment.</span></h2></div>
          <p>Curated scenes. Beautiful movement.<br />One photo can change the whole story.</p>
        </div>
        <div className="filters" role="tablist" aria-label="Template categories">
          {categories.map((category) => <button key={category} className={activeCategory === category ? "filter active" : "filter"} onClick={() => setActiveCategory(category)}>{category}</button>)}
        </div>
        <div className="template-grid">
          {filtered.map((item) => (
            <article className="template-card" key={item.id}>
              <button className="template-visual" style={{ background: item.gradient }} onClick={() => setSelected(item)} aria-label={"View " + item.title}>
                <span className="template-symbol">{item.symbol}</span><span className="template-tag">{item.tag}</span><span className="preview-play">▶</span><span className="visual-index">RM — 0{item.id}</span>
              </button>
              <div className="template-info"><div><h3>{item.title}</h3><p>{item.people} {item.people === 1 ? "person" : "people"} · {item.category}</p></div><strong>{formatPrice(item.price)}</strong></div>
              <button className="card-link" onClick={() => setSelected(item)}>View template <span>↗</span></button>
            </article>
          ))}
        </div>
        <div className="catalog-note"><span>✦</span> New scenes are added to the collection regularly.</div>
      </section>

      <section className="how-section" id="how">
        <div className="section-wrap">
          <div className="eyebrow">SIMPLE BY DESIGN</div><h2>Your story in <span className="gradient-text">three steps.</span></h2>
          <div className="steps-grid">
            <div className="step"><span className="step-number">01</span><div className="step-icon">▧</div><h3>Choose a scene</h3><p>Find the video template that feels like your moment.</p></div>
            <div className="step"><span className="step-number">02</span><div className="step-icon">＋</div><h3>Add your photos</h3><p>Upload the exact number of photos required by the template.</p></div>
            <div className="step"><span className="step-number">03</span><div className="step-icon">✧</div><h3>Get your video</h3><p>Our AI workflow turns your photos into a personalised video.</p></div>
          </div>
        </div>
      </section>

      <section className="closing-cta"><div className="eyebrow">THE NEXT SCENE IS YOURS</div><h2>Ready to step <em>into the story?</em></h2><a className="primary-button" href="#templates">Find your template <span>↗</span></a></section>

      <footer id="footer"><a className="brand" href="#"><span className="brand-mark">R</span> remotion<span className="brand-ai">.ai</span></a><span>© 2026 ReMotion AI. Made for moments that matter.</span><a href="/admin">Admin access ↗</a></footer>

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="template-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close">×</button><div className="modal-preview" style={{ background: selected.gradient }}><span>{selected.symbol}</span></div><div className="modal-content"><div className="eyebrow">TEMPLATE DETAILS</div><h2>{selected.title}</h2><p>This template needs <strong>{selected.people} {selected.people === 1 ? "photo" : "photos"}</strong>. After payment is confirmed, you will be able to upload your photos and start creating.</p><div className="modal-price">{formatPrice(selected.price)}</div><button className="primary-button full-button" onClick={() => alert("Online ordering will be enabled in the next development stage.")}>Continue <span>↗</span></button><small>Demo catalogue · Checkout is coming soon</small></div></div></div>}
    </main>
  );
}