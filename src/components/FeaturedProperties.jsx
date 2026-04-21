
import PropertyCard from "./PropertyCard.jsx";
import property1 from "../assets/property1.jpg";
import property2 from "../assets/property2.jpg";
import property3 from "../assets/property3.jpg";

const properties = [
  {
    image: property1,
    title: "Manhattan Sky Penthouse",
    location: "Kokapet, Hyderabad",
    price: "₹4,850,000",
    beds: 4,
    baths: 3,
    sqft: "3,200",
    tag: "Featured",
  },
  {
    image: property2,
    title: "Oceanfront Beach Villa",
    location: "Auroville, Puducherry",
    price: "₹7,200,000",
    beds: 5,
    baths: 4,
    sqft: "4,500",
    tag: "New",
  },
  {
    image: property3,
    title: "Grand Heritage Estate",
    location: "Ooty, Tamil Nadu",
    price: "₹3,950,000",
    beds: 6,
    baths: 5,
    sqft: "6,800",
  },
];

const FeaturedProperties = () => {
  return (
    <section id="properties" className="section-properties">
      <div className="container">
        <div className="section-header">
          <p className="section-tag">Our Portfolio</p>
          <h2 className="section-title">Featured Properties</h2>
          <p className="section-desc">Handpicked luxury residences that define sophisticated living</p>
        </div>
        <div className="properties-grid">
          {properties.map((property) => (
            <PropertyCard key={property.title} {...property} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
