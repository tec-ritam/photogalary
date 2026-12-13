export default function MemoriesBar({ memoriesList, onSelectMemory }) {
  if (!memoriesList || memoriesList.length === 0) return null;

  return (
    <section className="pv-memories-section" aria-label="Highlights">
      <div className="pv-section-header">
        <span className="pv-section-title">Highlights</span>
      </div>
      <div className="pv-memories-scroller">
        {memoriesList.map((memory, idx) => (
          <button
            type="button"
            key={memory.id}
            className="pv-memory-card"
            onClick={() => onSelectMemory(memory)}
          >
            <img src={memory.photos[0]?.url} alt={memory.title} />
            <div className="pv-memory-overlay">
              <span className="pv-mono pv-memory-index">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="pv-memory-title">{memory.title}</span>
              <span className="pv-memory-subtitle">{memory.subtitle}</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
