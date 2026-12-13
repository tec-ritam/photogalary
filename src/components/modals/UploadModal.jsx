import Icon from "../common/Icon.jsx";

export default function UploadModal({
  isOpen,
  pendingFiles,
  uploadCustomTitle,
  setUploadCustomTitle,
  allAvailableCategories,
  selectedUploadCategory,
  setSelectedUploadCategory,
  customUploadCategory,
  setCustomUploadCategory,
  isUploading,
  onConfirm,
  onClose,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="pv-modal-backdrop"
      onClick={() => !isUploading && onClose()}
    >
      <div
        className="pv-modal-card pv-upload-dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pv-modal-header">
          <div className="pv-upload-title-group">
            <div className="pv-upload-icon-box">
              <Icon name="cloud_upload" size={18} />
            </div>
            <div>
              <h3>Upload photographs</h3>
              <p className="pv-mono">
                {pendingFiles.length} {pendingFiles.length === 1 ? "file selected" : "files selected"}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="pv-icon-btn"
            onClick={onClose}
            disabled={isUploading}
            aria-label="Close upload dialog"
          >
            <Icon name="close" size={18} />
          </button>
        </div>

        <div className="pv-upload-preview-strip">
          {pendingFiles.map((p, idx) => (
            <div key={idx} className="pv-upload-thumb">
              <img src={p.url} alt={p.name} />
              <span className="pv-upload-thumb-name" title={p.name}>
                {p.name}
              </span>
            </div>
          ))}
        </div>

        <div className="pv-field">
          <label htmlFor="upload-custom-title">Title (optional)</label>
          <div className="pv-input-box">
            <input
              id="upload-custom-title"
              type="text"
              placeholder={
                pendingFiles[0]?.name.replace(/\.[^/.]+$/, "") || "Frame title"
              }
              value={uploadCustomTitle}
              onChange={(e) => setUploadCustomTitle(e.target.value)}
            />
          </div>
        </div>

        <div className="pv-upload-category-section">
          <div className="pv-field-row">
            <label>Destination album</label>
            <span className="pv-mono pv-muted-meta">Default: My Uploads</span>
          </div>

          <div className="pv-category-chips-selector">
            {allAvailableCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`pv-category-select-pill ${
                  selectedUploadCategory === cat && !customUploadCategory
                    ? "active"
                    : ""
                }`}
                onClick={() => {
                  setSelectedUploadCategory(cat);
                  setCustomUploadCategory("");
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="pv-input-box pv-custom-cat-box">
            <Icon name="add" size={16} className="pv-input-icon" />
            <input
              type="text"
              placeholder="Or enter a new album name"
              value={customUploadCategory}
              onChange={(e) => setCustomUploadCategory(e.target.value)}
            />
          </div>
        </div>

        <div className="pv-modal-actions">
          <button
            type="button"
            className="pv-btn-secondary"
            onClick={onClose}
            disabled={isUploading}
          >
            Cancel
          </button>

          <button
            type="button"
            className="pv-btn-primary pv-upload-confirm-btn"
            onClick={onConfirm}
            disabled={isUploading}
          >
            {isUploading ? (
              <>
                <Icon name="progress_activity" size={16} />
                <span>Uploading</span>
              </>
            ) : (
              <>
                <Icon name="cloud_upload" size={16} />
                <span>Upload frames</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
