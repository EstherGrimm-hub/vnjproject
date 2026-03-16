import AuthModal from "../components/AuthModal";
import { logoutUser } from "../utils/auth";
import React, { useMemo, useState } from "react";
import QuickCart from "../components/QuickCart";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import { siteData } from "../data/siteData";
import { getCart, getCurrentUser, saveCart } from "../utils/storage";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const [currentUser, setCurrentUser] = useState(getCurrentUser());
  const cart = getCart();

  const cartCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const filteredProducts = selectedCategory
    ? siteData.products.filter((p) => p.category === selectedCategory)
    : siteData.products;

  return (
    <>
      <Navbar
  currentUser={currentUser}
  cartCount={cartCount}
  onCartClick={() => setIsCartOpen(true)}
  onOpenAuth={() => setIsAuthOpen(true)}
  onLogout={() => {
    logoutUser();
    setCurrentUser(null);
    alert("Bạn đã đăng xuất.");
  }}
/>
<QuickCart
  isOpen={isCartOpen}
  cart={cart}
  onClose={() => setIsCartOpen(false)}
/>
<AuthModal
  isOpen={isAuthOpen}
  onClose={() => setIsAuthOpen(false)}
  onAuthSuccess={(user) => setCurrentUser(user)}
/>

      <main>
        <section className="hero-section">
          <div className="container hero-content">
            <div className="hero-text">
              <h1>{siteData.hero.title}</h1>
              <p>{siteData.hero.description}</p>
              <button className="shop-btn">
                {siteData.hero.buttonText}
              </button>
            </div>

            <div className="hero-image">
              <img src={siteData.hero.image} alt={siteData.hero.title} />
            </div>
          </div>
        </section>
        <section className="brands-section">
  <div className="container brand-strip">
    {siteData.brands.map((brand, index) => (
      <div className="brand-item" key={index}>
        <img src={brand.logo} alt={brand.name} />
      </div>
    ))}
  </div>
</section>

        <section className="category-section">
          <div className="container">
            <h2 className="section-title">Shop By Category</h2>

            <div className="category-grid">
              {siteData.categories.map((category) => (
                <div className="category-card" key={category.key}>
                  <img src={category.image} alt={category.title} />

                  <button
                    className="category-filter-btn"
                    onClick={() => setSelectedCategory(category.key)}
                  >
                    {category.title}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="products-section">
          <div className="container">
            <div className="products-header">
              <h2 className="section-title">
                {selectedCategory
                  ? siteData.categories.find((c) => c.key === selectedCategory)?.title
                  : "All Products"}
              </h2>

              <button
                className="view-all"
                onClick={() => setSelectedCategory(null)}
              >
                View All
              </button>
            </div>

            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}