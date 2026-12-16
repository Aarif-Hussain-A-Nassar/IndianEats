"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Recipe, recipesData } from "@/lib/recipes";

function RecipeGuide({ recipe, close }: { recipe: Recipe; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [servings, setServings] = useState(4);
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [steps, setSteps] = useState<number[]>([]);
  const [copied, setCopied] = useState("");
  const formatAmount = (quantity: number, unit: string) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: unit === "pcs" || unit === "pods" ? 0 : 2 }).format(quantity * servings / 4);
  useEffect(() => {
    const active = document.activeElement as HTMLElement | null;
    const element = dialog.current;
    element?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { element?.close(); document.body.style.overflow = previous; active?.focus(); };
  }, []);
  const toggleIngredient = (name: string) => setIngredients(current => current.includes(name) ? current.filter(item => item !== name) : [...current, name]);
  const toggleStep = (index: number) => setSteps(current => current.includes(index) ? current.filter(step => step !== index) : [...current, index]);
  async function copyIngredients() {
    try {
      await navigator.clipboard.writeText(`${recipe.name} — ${servings} servings\n${recipe.ingredients.map(i => `${formatAmount(i.baseQty, i.unit)} ${i.unit} ${i.name.replace(/\s*\([^)]*\)$/, "")}`).join("\n")}`);
      setCopied("Ingredient list copied.");
    } catch { setCopied("Copy is unavailable in this browser. You can select the ingredient list below."); }
  }
  return <dialog ref={dialog} className="recipe-dialog" aria-labelledby="recipe-title" onCancel={close} onClick={event => { if (event.target === event.currentTarget) close(); }}>
    <div className="recipe-dialog-heading"><div><span className="section-tag">Your cooking companion</span><h2 id="recipe-title">{recipe.name}</h2><p>{recipe.time} cooking · {recipe.difficulty}</p></div><button className="recipe-close" aria-label="Close recipe" onClick={close}>×</button></div>
    <div className="recipe-guide-body">
      <section className="recipe-ingredients"><h3>Make it for your table</h3><p>Change the servings. Ingredient amounts update instantly.</p>
        <div className="recipe-servings"><button aria-label="Fewer servings" disabled={servings === 1} onClick={() => setServings(n => n - 1)}>−</button><label>Servings<input type="number" min={1} max={12} value={servings} onChange={e => setServings(Math.max(1, Math.min(12, Math.round(Number(e.target.value) || 1))))} /></label><button aria-label="More servings" disabled={servings === 12} onClick={() => setServings(n => n + 1)}>+</button></div>
        <div className="recipe-presets" aria-label="Serving presets">{[2,4,6,8].map(n => <button key={n} aria-pressed={servings === n} onClick={() => setServings(n)}>{n} people</button>)}</div>
        <p className="recipe-scaling-note" role="status">Amounts for {servings} {servings === 1 ? "person" : "people"} · Base recipe serves 4</p>
        <h3>Ingredients <small>{ingredients.length}/{recipe.ingredients.length} ready</small></h3>
        <div className="recipe-ingredient-list">{recipe.ingredients.map(i => <label key={i.name} className={ingredients.includes(i.name) ? "is-checked" : ""}><input type="checkbox" checked={ingredients.includes(i.name)} onChange={() => toggleIngredient(i.name)} /><span>{i.name.replace(/\s*\([^)]*\)$/, "")}</span><strong>{formatAmount(i.baseQty, i.unit)} {i.unit}</strong></label>)}</div>
        <button className="store-text-link" onClick={copyIngredients}>Copy ingredient list ↗</button><p role="status">{copied}</p><p className="recipe-scaling-note">Season to taste. Cooking time does not scale with servings; larger batches may need more time. Whole pieces are rounded.</p>
      </section>
      <section className="recipe-method"><h3>Let’s get cooking</h3><div className="recipe-progress"><span>{steps.length} of {recipe.steps.length} steps complete</span><button onClick={() => { setSteps([]); setIngredients([]); }}>Reset checklist</button></div><progress aria-label="Recipe progress" value={steps.length} max={recipe.steps.length} />
        <div className="recipe-step-list">{recipe.steps.map((step,index) => <label key={index} className={steps.includes(index) ? "is-checked" : ""}><input type="checkbox" checked={steps.includes(index)} onChange={() => toggleStep(index)} /><span><b>Step {index + 1}</b>{step}</span></label>)}</div>
        {steps.length === recipe.steps.length && <p role="status" className="recipe-done">All steps complete. Time to enjoy your creation!</p>}
      </section>
    </div>
    <div className="recipe-dialog-footer"><span>Find spices for your next meal.</span><button className="btn-primary" onClick={() => { close(); document.getElementById("products")?.scrollIntoView({behavior:"smooth"}); }}>Browse ingredients ↗</button></div>
  </dialog>;
}

export default function Recipes() {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<Recipe | null>(null);
  const recipes = recipesData.filter(r => category === "All" || (category === "Quick" ? r.timeMinutes <= 30 : r.category === category));
  return <section id="recipes" className="recipes-section"><div className="container">
    <header className="recipes-heading"><span className="section-tag">From pantry to plate</span><h2 className="section-title">A little inspiration.<br />A lot of flavour.</h2><p>Five recipes to make your own. Adjust servings, gather your ingredients and tick off each step as you cook.</p></header>
    <div className="recipe-filter-bar" aria-label="Filter recipes">{["All", "Quick", "Regional Classics", "Vegetarian Crowds"].map(tab => <button key={tab} aria-pressed={category === tab} onClick={() => setCategory(tab)}>{tab === "Vegetarian Crowds" ? "Vegetarian" : tab === "Quick" ? "30-minute cooking" : tab}</button>)}</div>
    <div className="recipe-card-grid">{recipes.map(recipe => <article className="card recipe-card" key={recipe.name}><div className="recipe-card-image"><Image src={recipe.image} alt={recipe.image.endsWith('.svg') ? `${recipe.name} — ingredient placeholder illustration` : recipe.name} fill sizes="(max-width: 650px) 90vw, (max-width: 1000px) 45vw, 30vw" /><span>{recipe.difficulty}</span>{recipe.image.endsWith('.svg') && <small>Ingredient illustration</small>}</div><div className="recipe-card-content"><p className="section-tag">{recipe.time} cooking · 4 servings</p><h3>{recipe.name}</h3><p>{recipe.desc}</p><div className="recipe-card-features"><span>Adjust servings</span><span>Step-by-step</span></div><button className="btn-primary" onClick={() => setSelected(recipe)} aria-label={`Cook ${recipe.name}`}>Let’s cook ↗</button></div></article>)}</div>
    <p className="recipe-time-note">Cooking times are estimates; allow extra time for marinating and preparation where noted in the steps.</p>
  </div>{selected && <RecipeGuide key={selected.name} recipe={selected} close={() => setSelected(null)} />}</section>;
}
