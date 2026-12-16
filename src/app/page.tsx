import Navbar from "./components/Navbar";
import Storefront from "./components/Storefront";
import Catalog from "./components/Catalog";
import Features from "./components/Features";
import Recipes from "./components/Recipes";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Storefront />
        <section className="store-catalog-section"><div className="container"><Catalog /></div></section>
        <Recipes />
        <Features />
        <About />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
