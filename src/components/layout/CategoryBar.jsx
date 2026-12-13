import Icon from "../common/Icon.jsx";

export default function CategoryBar({
  categories,
  selectedCategory,
  setSelectedCategory,
  handleDeleteCategory,
  onOpenNewAlbumModal,
}) {
  const allChips = Array.from(new Set(["All", "Favorites", ...(categories || [])]));

  return (
    <div className="pv-filter-bar" role="region" aria-label="Album filters">
      {allChips.map((cat) => {
        const isDeletable = cat !== "All" && cat !== "Favorites" && cat !== "My Uploads";
        return (
          <div key={cat} className="pv-filter-chip-wrapper">
            <button
              type="button"
              className={`pv-filter-chip ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              <span>{cat}</span>
            </button>
            {isDeletable && (
              <button
                type="button"
                className="pv-delete-chip-btn"
                onClick={(e) => handleDeleteCategory(cat, e)}
                title={`Delete category ${cat}`}
                aria-label={`Delete category ${cat}`}
              >
                <Icon name="close" size={12} />
              </button>
            )}
          </div>
        );
      })}
      <button
        type="button"
        className="pv-filter-chip pv-add-album-chip"
        onClick={onOpenNewAlbumModal}
        title="Create new album"
      >
        <Icon name="add" size={14} />
        <span>New album</span>
      </button>
    </div>
  );
}
