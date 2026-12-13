import Icon from "../common/Icon.jsx";

export default function FloatingActionBar({
  selectedPhotoIds,
  activePhotos,
  onClearSelection,
  onBatchFavorite,
  onBatchTrash,
  addToast,
}) {
  if (!selectedPhotoIds || selectedPhotoIds.size === 0) return null;

  const handleDownloadSelected = () => {
    const selectedList = activePhotos.filter((p) => selectedPhotoIds.has(p.id));
    selectedList.forEach((p) => {
      const a = document.createElement("a");
      a.href = p.url;
      a.download = p.title || "photo";
      a.target = "_blank";
      a.click();
    });
    if (addToast) {
      addToast(`Downloading ${selectedList.length} selected photos`, "info");
    }
  };

  return (
    <div className="pv-floating-action-bar" role="toolbar" aria-label="Selection actions">
      <div className="pv-selection-count">
        <button
          type="button"
          className="pv-icon-btn"
          onClick={onClearSelection}
          title="Clear selection"
          aria-label="Clear selection"
        >
          <Icon name="close" size={16} />
        </button>
        <span className="pv-mono">{selectedPhotoIds.size} selected</span>
      </div>

      <div className="pv-floating-actions">
        <button
          type="button"
          className="pv-icon-btn"
          onClick={() => onBatchFavorite(true)}
          title="Add to favorites"
          aria-label="Add selected to favorites"
        >
          <Icon name="star_border" size={18} />
        </button>
        <button
          type="button"
          className="pv-icon-btn"
          onClick={onBatchTrash}
          title="Move to trash"
          aria-label="Move selected to trash"
        >
          <Icon name="delete" size={18} />
        </button>
        <button
          type="button"
          className="pv-icon-btn"
          onClick={handleDownloadSelected}
          title="Download selected"
          aria-label="Download selected"
        >
          <Icon name="download" size={18} />
        </button>
      </div>
    </div>
  );
}
