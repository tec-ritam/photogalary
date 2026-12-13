import Icon from "../common/Icon.jsx";

export default function AlbumsView({
  allAvailableCategories,
  photos,
  onSelectAlbum,
  handleDeleteCategory,
  onOpenNewAlbumModal,
}) {
  return (
    <div className="pv-albums-view">
      <div className="pv-view-header pv-view-header-row">
        <div>
          <h1>Albums</h1>
          <p>Curated collections synced to your cloud archive</p>
        </div>
        <button
          type="button"
          className="pv-btn-secondary pv-upload-btn"
          onClick={onOpenNewAlbumModal}
        >
          <Icon name="add" size={16} />
          <span>New album</span>
        </button>
      </div>

      <div className="pv-albums-grid">
        {allAvailableCategories.map((catName, idx) => {
          const albumPhotos = photos.filter(
            (p) =>
              !p.isTrashed &&
              (p.category === catName || p.album === catName)
          );
          const fallback = idx % 2 === 0 ? "./samples/coast.jpg" : "./samples/courtyard.jpg";
          const cover = albumPhotos[0]?.url || fallback;

          return (
            <div
              key={catName}
              className="pv-album-item"
              onClick={() => onSelectAlbum(catName)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectAlbum(catName);
                }
              }}
            >
              <div className="pv-album-cover">
                <img src={cover} alt={catName} />
                {catName !== "My Uploads" && (
                  <button
                    type="button"
                    className="pv-card-delete-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteCategory(catName, e);
                    }}
                    title={`Delete album ${catName}`}
                    aria-label={`Delete album ${catName}`}
                  >
                    <Icon name="delete" size={16} />
                  </button>
                )}
              </div>
              <div className="pv-album-meta">
                <h3>{catName}</h3>
                <span className="pv-mono">
                  {albumPhotos.length} {albumPhotos.length === 1 ? "item" : "items"}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
