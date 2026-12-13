import Icon from "../common/Icon.jsx";

export default function PhotoEditorModal({
  editingPhoto,
  activeFilter,
  setActiveFilter,
  editorAdjustments,
  setEditorAdjustments,
  photoFilters,
  isSaving = false,
  onClose,
  onSave,
}) {
  if (!editingPhoto) return null;

  return (
    <div className="pv-editor-overlay">
      <div className="pv-editor-topbar">
        <button
          type="button"
          className="pv-icon-btn"
          onClick={onClose}
          disabled={isSaving}
          title="Cancel edits"
          aria-label="Cancel edits"
        >
          <Icon name="close" size={18} />
        </button>
        <h3>Adjust exposure & tone</h3>
        <button
          type="button"
          className="pv-btn-primary"
          onClick={onSave}
          disabled={isSaving}
        >
          {isSaving ? "Saving" : "Save copy"}
        </button>
      </div>

      <div className="pv-editor-canvas">
        <img
          src={editingPhoto.url}
          alt={editingPhoto.title || "Editing frame"}
          style={{
            filter: `${photoFilters[activeFilter]} brightness(${editorAdjustments.brightness}%) contrast(${editorAdjustments.contrast}%) saturate(${editorAdjustments.saturation}%)`,
          }}
        />
      </div>

      <div className="pv-editor-toolbox">
        <div className="pv-filter-presets">
          {Object.entries(photoFilters).map(([name, cssFilter]) => (
            <button
              type="button"
              key={name}
              className={`pv-preset-thumb ${activeFilter === name ? "active" : ""}`}
              onClick={() => setActiveFilter(name)}
            >
              <img
                src={editingPhoto.url}
                alt={name}
                style={{ filter: cssFilter }}
              />
              <span>{name}</span>
            </button>
          ))}
        </div>

        <div className="pv-slider-grid">
          <div className="pv-slider-control">
            <div className="pv-slider-label">
              <span>Brightness</span>
              <span className="pv-mono">{editorAdjustments.brightness}%</span>
            </div>
            <input
              type="range"
              min="50"
              max="150"
              aria-label="Brightness"
              value={editorAdjustments.brightness}
              onChange={(e) =>
                setEditorAdjustments({
                  ...editorAdjustments,
                  brightness: Number(e.target.value),
                })
              }
            />
          </div>

          <div className="pv-slider-control">
            <div className="pv-slider-label">
              <span>Contrast</span>
              <span className="pv-mono">{editorAdjustments.contrast}%</span>
            </div>
            <input
              type="range"
              min="50"
              max="150"
              aria-label="Contrast"
              value={editorAdjustments.contrast}
              onChange={(e) =>
                setEditorAdjustments({
                  ...editorAdjustments,
                  contrast: Number(e.target.value),
                })
              }
            />
          </div>

          <div className="pv-slider-control">
            <div className="pv-slider-label">
              <span>Saturation</span>
              <span className="pv-mono">{editorAdjustments.saturation}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="200"
              aria-label="Saturation"
              value={editorAdjustments.saturation}
              onChange={(e) =>
                setEditorAdjustments({
                  ...editorAdjustments,
                  saturation: Number(e.target.value),
                })
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
