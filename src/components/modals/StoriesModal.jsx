import Icon from "../common/Icon.jsx";

export default function StoriesModal({
  activeMemory,
  memoryIndex,
  setMemoryIndex,
  onClose,
}) {
  if (!activeMemory) return null;

  return (
    <div className="pv-story-overlay">
      <div className="pv-story-progress-bar">
        {activeMemory.photos.map((_, i) => (
          <div key={i} className="pv-story-seg">
            <div
              className={`pv-story-seg-fill ${
                i < memoryIndex ? "filled" : i === memoryIndex ? "active" : ""
              }`}
            />
          </div>
        ))}
      </div>

      <div className="pv-story-top">
        <div className="pv-story-title">
          <strong>{activeMemory.title}</strong>
          <span className="pv-mono">{activeMemory.photos[memoryIndex]?.dateAdded}</span>
        </div>
        <button
          type="button"
          className="pv-icon-btn"
          onClick={onClose}
          aria-label="Close highlight"
        >
          <Icon name="close" size={18} />
        </button>
      </div>

      <div className="pv-story-img-container">
        <img
          src={activeMemory.photos[memoryIndex]?.url}
          alt={activeMemory.title}
        />
      </div>

      <div
        className="pv-story-tap-left"
        onClick={() => setMemoryIndex((i) => Math.max(0, i - 1))}
      />
      <div
        className="pv-story-tap-right"
        onClick={() => {
          if (memoryIndex < activeMemory.photos.length - 1) {
            setMemoryIndex((i) => i + 1);
          } else {
            onClose();
          }
        }}
      />
    </div>
  );
}
