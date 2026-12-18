"use client";
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { products, money, Product } from '@/lib/catalog';
import { readCart, saveCart } from '@/lib/cart';

function ProductCard({ product: p, announce }: {product: Product; announce: (s:string)=>void}) {
  const [variant, setVariant] = useState('small');
  const [quantity, setQuantity] = useState(1);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const v = p.variants.find(v => v.id === variant)!;
  return <article className="card product-card">
    <Image src={p.image} alt={`${p.name} — AI-generated illustrative product photo`} width={800} height={600} sizes="(max-width: 700px) 50vw, (max-width: 1000px) 50vw, 25vw" />
    <div className="product-content"><span className="section-tag">{p.category}</span><h3>{p.name}</h3><p className="product-description">{p.description}</p>
      <button className="product-options-toggle" aria-expanded={optionsOpen} aria-controls={`options-${p.id}`} onClick={()=>setOptionsOpen(!optionsOpen)}>{v.label}{quantity > 1 ? ` × ${quantity}` : ''} <span aria-hidden="true">{optionsOpen ? '−' : '⌄'}</span><span className="sr-only"> — choose options for {p.name}</span></button>
      <div id={`options-${p.id}`} className={`product-options${optionsOpen ? ' is-open' : ''}`}>
      <details><summary>Details</summary><p>{p.description} Sample pack options for {p.name}. Packaging, availability and final product information will be confirmed before launch.</p></details>
      <label>Pack size<select aria-label={`${p.name} pack size`} value={variant} onChange={e=>setVariant(e.target.value)}>{p.variants.map(v=><option key={v.id} value={v.id}>{v.label}</option>)}</select></label>
      <label className="product-quantity">Quantity<input aria-label={`${p.name} quantity`} type="number" min={1} max={p.stock} value={quantity} onChange={e=>setQuantity(Math.max(1,Math.min(p.stock,Math.round(Number(e.target.value)||1))))} /></label>
      </div>
      <div className="product-actions"><strong>{money(v.price * quantity)}</strong><button className="btn-primary" onClick={()=>{
        const items=readCart();
        if(items.filter(i=>i.id===p.id).length+quantity>p.stock || items.length+quantity>100) {announce('Sample stock limit reached. Please review your bag.');return;}
        try {saveCart([...items,...Array.from({length:quantity},()=>({id:p.id,variant:v.id,name:p.name,type:v.label,price:v.price/100}))]);announce(`${quantity} × ${p.name} added to your bag.`);} catch {announce('Could not save your bag. Please enable browser storage.');}
      }} aria-label={`Add ${p.name} to bag`}><span className="product-add-desktop">Add to bag</span><span className="product-add-mobile">Add +</span></button></div>
    </div>
  </article>;
}
export default function Catalog() {
  const [sort,setSort]=useState('featured'); const [query,setQuery]=useState(''); const [category,setCategory]=useState('All'); const [message,setMessage]=useState('');
  useEffect(()=>{if(!message)return; const timer=setTimeout(()=>setMessage(''),4000);return()=>clearTimeout(timer);},[message]);
  useEffect(()=>{const search=(e:Event)=>{setQuery((e as CustomEvent<string>).detail);setCategory('All');};window.addEventListener('catalog-search',search);return()=>window.removeEventListener('catalog-search',search);},[]);
  useEffect(() => {
    const browse = (event: Event) => {
      const detail = (event as CustomEvent<{category: string; query: string}>).detail;
      setCategory(detail.category); setQuery(detail.query);
    };
    window.addEventListener('catalog-browse', browse);
    return () => window.removeEventListener('catalog-browse', browse);
  }, []);
  const visible=products.filter(p=>(category==='All'||p.category===category)&&`${p.name} ${p.description}`.toLowerCase().includes(query.toLowerCase())).sort((a,b)=>sort==='price-low'?a.variants[0].price-b.variants[0].price:sort==='price-high'?b.variants[0].price-a.variants[0].price:sort==='name'?a.name.localeCompare(b.name):0);
  return <div id="products" className="catalog"><div className="catalog-heading"><span className="section-tag">The Indian Eats pantry</span><h2 className="section-title">Our Products</h2><p>Everyday ingredients. A world of flavour.</p><p className="sample-note">Local preview · All images, prices, pack sizes and stock are samples. Test payments only.</p></div>
    <div className="catalog-filters"><label>Search products<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try cardamom or honey" /></label><label>Category<select value={category} onChange={e=>setCategory(e.target.value)}>{['All','Spices','Coffee & drinks','Sweeteners'].map(c=><option key={c}>{c}</option>)}</select></label><label>Sort by<select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Original order</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name: A to Z</option></select></label><a className="btn-outline" href="/checkout">View bag</a></div>
    <p aria-live="polite">{visible.length} products</p><p role="status" className="catalog-status">{message}</p>
    {visible.length ? <div className="product-grid">{visible.map(p=><ProductCard key={p.id} product={p} announce={setMessage}/>)}</div> : <div className="catalog-empty"><p>No products found. Try another search or category.</p><button className="btn-outline" onClick={()=>{setQuery('');setCategory('All');}}>Clear filters</button></div>}
  </div>;
}

