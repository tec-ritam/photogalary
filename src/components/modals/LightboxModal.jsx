import Icon from "../common/Icon.jsx";

export default function LightboxModal({
  currentPhoto,
  zoomLevel,
  setZoomLevel,
  showInfoPanel,
  setShowInfoPanel,
  onClose,
  onPrev,
  onNext,
  onToggleFavorite,
  onEdit,
  onTrash,
}) {
  if (!currentPhoto) return null;

  return (
    <div className="pv-lightbox-overlay">
      <div className="pv-lightbox-topbar">
        <button
          type="button"
          className="pv-icon-btn"
          onClick={onClose}
          title="Close viewer"
          aria-label="Close viewer"
        >
          <Icon name="arrow_back" size={18} />
        </button>

        <div className="pv-lightbox-title-group">
          <h3>{currentPhoto.title}</h3>
          <span className="pv-mono">{currentPhoto.dateAdded}</span>
        </div>

        <div className="pv-lightbox-actions">
          <button
            type="button"
            className="pv-icon-btn"
            onClick={() => setZoomLevel((z) => Math.min(3, z + 0.3))}
            title="Zoom in"
            aria-label="Zoom in"
          >
            <Icon name="zoom_in" size={18} />
          </button>
          <button
            type="button"
            className="pv-icon-btn"
            onClick={() => setZoomLevel((z) => Math.max(0.5, z - 0.3))}
            title="Zoom out"
            aria-label="Zoom out"
          >
            <Icon name="zoom_out" size={18} />
          </button>
          <button
            type="button"
            className="pv-icon-btn"
            onClick={() => setZoomLevel(1)}
            title="Reset zoom"
            aria-label="Reset zoom"
          >
            <Icon name="restart_alt" size={18} />
          </button>

          <button
            type="button"
            className={`pv-icon-btn ${currentPhoto.isFavorite ? "active" : ""}`}
            onClick={() => onToggleFavorite(currentPhoto.id)}
            title="Favorite"
            aria-label="Toggle favorite"
          >
            <Icon name={currentPhoto.isFavorite ? "star" : "star_border"} size={18} />
          </button>

          <button
            type="button"
            className="pv-icon-btn"
            onClick={() => onEdit(currentPhoto)}
            title="Edit photo"
            aria-label="Edit photo"
          >
            <Icon name="tune" size={18} />
          </button>

          <button
            type="button"
            className={`pv-icon-btn ${showInfoPanel ? "active" : ""}`}
            onClick={() => setShowInfoPanel((p) => !p)}
            title="Details"
            aria-label="Toggle details"
          >
            <Icon name="info" size={18} />
          </button>

          <button
            type="button"
            className="pv-icon-btn"
            onClick={() => onTrash(currentPhoto.id)}
            title="Move to trash"
            aria-label="Move to trash"
          >
            <Icon name="delete" size={18} />
          </button>

          <a
            className="pv-icon-btn"
            href={currentPhoto.url}
            download={currentPhoto.title}
            target="_blank"
            rel="noreferrer"
            title="Download"
            aria-label="Download photo"
          >
            <Icon name="download" size={18} />
          </a>
        </div>
      </div>

      <div className="pv-lightbox-canvas">
        <button
          type="button"
          className="pv-nav-arrow pv-arrow-left"
          onClick={onPrev}
          title="Previous photo"
          aria-label="Previous photo"
        >
          <Icon name="chevron_left" size={20} />
        </button>

        <div className="pv-lightbox-img-wrapper">
          <img
            src={currentPhoto.url}
            alt={currentPhoto.title}
            style={{ transform: `scale(${zoomLevel})` }}
          />
        </div>

        <button
          type="button"
          className="pv-nav-arrow pv-arrow-right"
          onClick={onNext}
          title="Next photo"
          aria-label="Next photo"
        >
          <Icon name="chevron_right" size={20} />
        </button>
      </div>

      {showInfoPanel && (
        <aside className="pv-info-drawer" aria-label="Photo metadata">
          <div className="pv-info-header">
            <h3>Details</h3>
            <button
              type="button"
              className="pv-icon-btn"
              onClick={() => setShowInfoPanel(false)}
              aria-label="Close details"
            >
              <Icon name="close" size={18} />
            </button>
          </div>

          <div className="pv-info-body">
            <div className="pv-info-item">
              <Icon name="calendar_today" size={18} />
              <div>
                <strong>Captured</strong>
                <p className="pv-mono">{currentPhoto.dateAdded || "Today"}</p>
              </div>
            </div>

            <div className="pv-info-item">
              <Icon name="image" size={18} />
              <div>
                <strong>Title</strong>
                <p>{currentPhoto.title}</p>
              </div>
            </div>

            <div className="pv-info-item">
              <Icon name="category" size={18} />
              <div>
                <strong>Album</strong>
                <p>{currentPhoto.category || "My Uploads"}</p>
              </div>
            </div>

            <div className="pv-info-item">
              <Icon name="person" size={18} />
              <div>
                <strong>Owner</strong>
                <p>{currentPhoto.uploaderName || "Private archive"}</p>
              </div>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
