"use client";

import Image from "next/image";
import { useState } from "react";
import { money, products } from "@/lib/catalog";

const categories = [
  { name: "Spices", description: "Whole spices & kitchen essentials", image: "cardamom", mark: "01" },
  { name: "Coffee & drinks", description: "For your everyday brew", image: "coffee-beans", mark: "02" },
  { name: "Sweeteners", description: "Honey & traditional jaggery", image: "natural-honey", mark: "03" },
];

function browse(category = "All", query = "") {
  window.dispatchEvent(new CustomEvent("catalog-browse", { detail: { category, query } }));
  document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
}

export default function Storefront() {
  const [search, setSearch] = useState("");
  const featured = ["cardamom", "pepper", "cloves", "cinnamon-rolls"].map(id => products.find(p => p.id === id)!);

  return (
    <section id="hero" className="storefront container">
      <div className="store-welcome"><span>Welcome to the Indian Eats pantry</span><span>Local preview · Test payments only</span></div>
      <form className="store-search" onSubmit={e => { e.preventDefault(); browse("All", search); }}>
        <label htmlFor="store-search">Find your next ingredient</label>
        <input id="store-search" aria-label="Find your next ingredient" type="search" placeholder="Search cardamom, coffee, honey…" value={search} onChange={e => setSearch(e.target.value)} />
        <button type="submit" className="btn-primary">Search pantry ↗</button>
      </form>

      <div className="store-hero-grid">
        <aside className="store-categories" aria-label="Shop by category">
          <h2>Shop by category</h2>
          <button onClick={() => browse()}><span>All products</span><span>23 ↗</span></button>
          {categories.map(c => <button key={c.name} onClick={() => browse(c.name)}><span>{c.name}</span><span>{products.filter(p => p.category === c.name).length} ↗</span></button>)}
          <div className="category-footnote"><span className="section-tag">A little inspiration</span><p>Build a pantry for the dishes you love.</p><a href="#recipes">Explore the recipes →</a></div>
        </aside>
        <div className="store-banner">
          <div className="store-banner-copy"><span className="section-tag">Small ingredients. Big flavour.</span><h1>A world of flavour,<br /><em>in your kitchen.</em></h1><p>Explore spices, warming brews and sweet pantry favourites. Find the ingredients for your next delicious idea.</p><button className="btn-primary" onClick={() => browse()}>Shop all 23 products ↗</button><span className="store-banner-caption">Spices · Coffee & drinks · Sweeteners</span></div>
          <div className="store-banner-art"><Image src="/images/hero-spices.png" alt="Illustrative arrangement of spices for the Indian Eats pantry" fill priority sizes="(max-width: 700px) 90vw, 45vw" /><span>THE INDIAN EATS PANTRY</span></div>
        </div>
      </div>

      <div className="store-benefits">
        <div><span aria-hidden="true">01</span><p><strong>Explore 23 ingredients</strong><small>From everyday staples to fragrant additions</small></p></div>
        <div><span aria-hidden="true">02</span><p><strong>Choose your pack</strong><small>Compare sample sizes before adding to your bag</small></p></div>
        <div><span aria-hidden="true">03</span><p><strong>Try the checkout</strong><small>Razorpay test mode · No real charges</small></p></div>
      </div>

      <div className="store-section-heading"><div><span className="section-tag">Find your favourites</span><h2>Shop the pantry</h2></div><button onClick={() => browse()} className="store-text-link">View all products ↗</button></div>
      <div className="store-category-tiles">{categories.map(c => <button key={c.name} onClick={() => browse(c.name)}><Image src={products.find(p => p.id === c.image)!.image} alt="" width={160} height={120} /><span><small>{c.mark} / THE COLLECTION</small><strong>{c.name}</strong><span>{c.description}</span></span><b aria-hidden="true">↗</b></button>)}</div>

      <div className="store-section-heading"><div><span className="section-tag">A place to begin</span><h2>Featured ingredients</h2></div><span className="store-sample-label">Illustrative photos · Sample prices</span></div>
      <div className="store-featured">{featured.map(p => <article key={p.id}><button className="featured-image" aria-label={`View ${p.name} pack options`} onClick={() => browse("All", p.name)}><Image src={p.image} alt={`${p.name} AI-generated illustrative product photo`} width={800} height={600} sizes="(max-width: 700px) 50vw, 25vw" /></button><div><span className="section-tag">{p.category}</span><h3>{p.name}</h3><p>From {money(p.variants[0].price)}</p><button className="store-text-link" onClick={() => browse("All", p.name)}>Choose pack →</button></div></article>)}</div>
    </section>
  );
}

