import heroBg from "../assets/hero-bg.jpg";

const MapPinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const HeroSection = () => {
  return (
    <section id="home" className="hero">
      <img src={heroBg} alt="Luxury Mediterranean villa at sunset" className="hero-bg" width={1920} height={1080} />
      <div className="hero-overlay" />

      <div className="hero-content">
        <p className="hero-subtitle animate-fade-in">Luxury Living Redefined</p>
        <h1 className="hero-title animate-fade-up">
          Find Your <br />
          <span className="text-gold-gradient">Dream Home</span>
        </h1>
        <p className="hero-description animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Discover exceptional properties in the world's most coveted locations.
          Where elegance meets extraordinary living.
        </p>

        <div className="hero-search animate-fade-up" style={{ animationDelay: "0.4s" }}>
          <div className="hero-search-input">
            <MapPinIcon />
            {/* <input type="text" placeholder="City, neighborhood, or address" /> */}
            <input 
  type="text" 
  placeholder="Enter city or state"
  list="states-list"
/>

<datalist id="states-list">
  <option value="Andhra Pradesh" />
  <option value="Telangana" />
  <option value="Karnataka" />
  <option value="Tamil Nadu" />
  <option value="Maharashtra" />
  <option value="Delhi" />
</datalist>

          </div>
          <select>
            <option>Property Type</option>
            <option>Villa</option>
            <option>Penthouse</option>
            <option>Estate</option>
          </select>
          <select>
            <option>Price Range</option>
            <option>₹1,00,000 - ₹3,00,000</option>
            <option>₹3,00,000 - ₹5,00,000</option>
            <option>₹5,00,000+</option>
          </select>
          <button className="hero-search-btn">
            <SearchIcon />
            Search
          </button>
        </div>

        <div className="hero-stats animate-fade-in" style={{ animationDelay: "0.6s" }}>
          {[
            { value: "2,500+", label: "Properties" },
            { value: "1,200+", label: "Happy Clients" },
            { value: "15+", label: "Years Experience" },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <p className="hero-stat-value">{stat.value}</p>
              <p className="hero-stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
