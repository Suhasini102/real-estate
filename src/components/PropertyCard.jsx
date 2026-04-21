const MapPinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);
const BedIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>
  </svg>
);
const BathIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><line x1="10" y1="5" x2="8" y2="7"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="7" y1="19" x2="7" y2="21"/><line x1="17" y1="19" x2="17" y2="21"/>
  </svg>
);
const MaximizeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>
  </svg>
);

const PropertyCard = ({ image, title, location, price, beds, baths, sqft, tag }) => {
  return (
    <div className="property-card">
      <div className="property-card-img-wrap">
        <img src={image} alt={title} loading="lazy" width={640} height={512} />
        {tag && <span className="property-card-tag">{tag}</span>}
        <div className="property-card-img-overlay" />
      </div>
      <div className="property-card-body">
        <p className="property-card-price">{price}</p>
        <h3 className="property-card-title">{title}</h3>
        <div className="property-card-location">
          <MapPinIcon />
          {location}
        </div>
        <div className="property-card-details">
          <div className="property-card-detail"><BedIcon /><span>{beds} Beds</span></div>
          <div className="property-card-detail"><BathIcon /><span>{baths} Baths</span></div>
          <div className="property-card-detail"><MaximizeIcon /><span>{sqft} sqft</span></div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
