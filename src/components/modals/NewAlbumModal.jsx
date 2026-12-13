import Icon from "../common/Icon.jsx";

export default function NewAlbumModal({
  isOpen,
  newAlbumName,
  setNewAlbumName,
  onConfirm,
  onClose,
}) {
  if (!isOpen) return null;

  return (
    <div className="pv-modal-backdrop" onClick={onClose}>
      <div className="pv-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="pv-modal-header">
          <h3>Create album</h3>
          <button
            type="button"
            className="pv-icon-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <Icon name="close" size={18} />
          </button>
        </div>
        <p className="pv-modal-desc">Group related frames into a named collection</p>
        <div className="pv-input-box" style={{ marginTop: 16 }}>
          <input
            type="text"
            placeholder="Album title (e.g. Summer Trip, Architecture)"
            value={newAlbumName}
            autoFocus
            onChange={(e) => setNewAlbumName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && newAlbumName.trim()) {
                onConfirm();
              }
            }}
          />
        </div>
        <div className="pv-modal-actions">
          <button type="button" className="pv-btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="pv-btn-primary" onClick={onConfirm}>
            Create album
          </button>
        </div>
      </div>
    </div>
  );
}
