import Icon from "../common/Icon.jsx";

export default function PhotoCard({
  photo,
  isSelected,
  onSelect,
  onToggleFavorite,
  onClick,
  frameNumber,
}) {
  return (
    <div
      className={`pv-photo-card ${isSelected ? "selected" : ""}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <img src={photo.url} alt={photo.title} loading="lazy" />

      {onSelect && (
        <button
          type="button"
          className={`pv-photo-select-btn ${isSelected ? "selected" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(photo.id, e);
          }}
          title="Select photo"
          aria-label={isSelected ? "Deselect photo" : "Select photo"}
        >
          <Icon name="check" size={14} />
        </button>
      )}

      {onToggleFavorite && (
        <button
          type="button"
          className={`pv-photo-fav-btn ${photo.isFavorite ? "active" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(photo.id, e);
          }}
          title={photo.isFavorite ? "Remove from favorites" : "Add to favorites"}
          aria-label={photo.isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Icon name={photo.isFavorite ? "star" : "star_border"} size={14} />
        </button>
      )}

      <div className="pv-photo-bottom-info">
        <span className="pv-photo-title">{photo.title}</span>
        {frameNumber && <span className="pv-mono pv-frame-tag">{frameNumber}</span>}
      </div>
    </div>
  );
}
