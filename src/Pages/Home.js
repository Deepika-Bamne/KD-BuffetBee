
function App() {
  return (
    <div id="app-wrapper">

      {/* ===== HEADER ===== */}
      <header id="main-header">
        <div className="logo-area">
          <h1 className="logo-text">BuffetBee</h1>
          <p className="tagline">Discover Buffets & Food Offers Near You</p>
        </div>
      </header>

      {/* ===== SEARCH SECTION ===== */}
      <section id="search-section">
        <input
          type="text"
          className="search-input"
          placeholder="Search restaurant or buffet..."
        />
        <button className="search-btn">Search</button>
      </section>

      {/* ===== CATEGORY SECTION ===== */}
      <section id="category-section">
        <div className="category-card">Pure Veg</div>
        <div className="category-card">Non Veg</div>
        <div className="category-card">Unlimited Buffet</div>
        <div className="category-card">Offers</div>
      </section>

      {/* ===== RESTAURANT LIST ===== */}
      <section id="restaurant-section">
        <h2 className="section-title">Popular Restaurants</h2>

        <div className="restaurant-grid">

          <div className="restaurant-card">
            <h3 className="restaurant-name">Green Leaf</h3>
            <p className="restaurant-type">Pure Veg</p>
            <p className="restaurant-offer">30% OFF</p>
            <p className="restaurant-price">Starting ₹299</p>
            <button className="view-btn">View Details</button>
          </div>

          <div className="restaurant-card">
            <h3 className="restaurant-name">Spice Hub</h3>
            <p className="restaurant-type">Non Veg</p>
            <p className="restaurant-offer">Flat ₹100 OFF</p>
            <p className="restaurant-price">Starting ₹249</p>
            <button className="view-btn">View Details</button>
          </div>

          <div className="restaurant-card">
            <h3 className="restaurant-name">Buffet Palace</h3>
            <p className="restaurant-type">Unlimited Buffet</p>
            <p className="restaurant-offer">20% OFF</p>
            <p className="restaurant-price">Starting ₹399</p>
            <button className="view-btn">View Details</button>
          </div>

        </div>
      </section>

      {/* ===== FOOTER ==== */}
      <footer id="main-footer">
        <p>© 2026 BuffetBee | Food & Buffet Finder</p>
      </footer>

    </div>
  );
}

export default App;