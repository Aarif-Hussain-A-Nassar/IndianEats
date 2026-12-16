export default function Testimonials() {
  return (
    <section id="testimonials" style={{ background: "linear-gradient(135deg, var(--brown-dark), var(--sage-dark))", padding: "70px 0", color: "var(--cream)" }}>
      <div className="container" style={{ textAlign: "center", maxWidth: 780 }}>
        <span className="section-tag" style={{ color: "var(--gold)" }}>Our story is just beginning</span>
        <h2 style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", lineHeight: 1.2, margin: "12px 0 20px" }}>Your kitchen. Your experience.</h2>
        <p style={{ fontSize: "1rem", lineHeight: 1.8, opacity: .85 }}>We’re preparing to launch Indian Eats. Customer stories will appear here once we have real feedback to share.</p>
        <a href="#recipes" className="btn-primary" style={{ marginTop: 28 }}>Find something to cook ↗</a>
      </div>
    </section>
  );
}
