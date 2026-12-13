import Icon from "../common/Icon.jsx";

export default function ExploreView({
  allAvailableCategories,
  photos,
  user,
  onSelectCategory,
  handleDeleteCategory,
}) {
  return (
    <div className="pv-explore-view">
      <div className="pv-view-header">
        <h1>Explore</h1>
        <p>Browse photographs grouped by category and upload source</p>
      </div>

      <div className="pv-explore-grid">
        {allAvailableCategories.map((catName, idx) => {
          const matching = photos.filter(
            (p) =>
              !p.isTrashed &&
              (p.category === catName ||
                (catName === "My Uploads" && (p.uploaded || (user && p.userId === user.id))))
          );
          const fallback = idx % 2 === 0 ? "./samples/courtyard.jpg" : "./samples/coast.jpg";
          const cover = matching[0]?.url || fallback;

          const iconName =
            catName === "My Uploads"
              ? "cloud_upload"
              : catName === "Nature"
              ? "forest"
              : catName === "Travel"
              ? "flight_takeoff"
              : catName === "Architecture"
              ? "location_city"
              : "collections_bookmark";

          return (
            <div
              key={catName}
              className="pv-explore-card"
              onClick={() => onSelectCategory(catName)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectCategory(catName);
                }
              }}
            >
              <img src={cover} alt={catName} />
              {catName !== "My Uploads" && (
                <button
                  type="button"
                  className="pv-card-delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteCategory(catName, e);
                  }}
                  title={`Delete category ${catName}`}
                  aria-label={`Delete category ${catName}`}
                >
                  <Icon name="delete" size={16} />
                </button>
              )}
              <div className="pv-explore-card-label">
                <Icon name={iconName} size={18} />
                <div className="pv-explore-card-meta">
                  <h3>{catName}</h3>
                  <span className="pv-mono">
                    {matching.length} {matching.length === 1 ? "frame" : "frames"}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
