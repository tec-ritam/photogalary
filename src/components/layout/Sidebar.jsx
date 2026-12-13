import Icon from "../common/Icon.jsx";

export default function Sidebar({
  sidebarCollapsed,
  activeTab,
  setActiveTab,
  selectedCategory,
  setSelectedCategory,
  photoCount = 0,
}) {
  return (
    <aside className={`pv-sidebar ${sidebarCollapsed ? "collapsed" : ""}`}>
      <div className="pv-nav-group">
        <span className="pv-nav-section-label">Library</span>
        <nav className="pv-nav-list" aria-label="Library navigation">
          <button
            type="button"
            className={`pv-nav-item ${
              activeTab === "photos" && selectedCategory === "All" ? "active" : ""
            }`}
            onClick={() => {
              setActiveTab("photos");
              setSelectedCategory("All");
            }}
            title="Photos"
          >
            <Icon name="photo_library" size={18} />
            <span className="pv-nav-text">Photos</span>
          </button>

          <button
            type="button"
            className={`pv-nav-item ${activeTab === "explore" ? "active" : ""}`}
            onClick={() => setActiveTab("explore")}
            title="Explore"
          >
            <Icon name="explore" size={18} />
            <span className="pv-nav-text">Explore</span>
          </button>

          <button
            type="button"
            className={`pv-nav-item ${activeTab === "favorites" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("favorites");
              setSelectedCategory("All");
            }}
            title="Favorites"
          >
            <Icon name="star_border" size={18} />
            <span className="pv-nav-text">Favorites</span>
          </button>

          <button
            type="button"
            className={`pv-nav-item ${activeTab === "albums" ? "active" : ""}`}
            onClick={() => setActiveTab("albums")}
            title="Albums"
          >
            <Icon name="photo_album" size={18} />
            <span className="pv-nav-text">Albums</span>
          </button>

          <button
            type="button"
            className={`pv-nav-item ${activeTab === "trash" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("trash");
              setSelectedCategory("All");
            }}
            title="Trash"
          >
            <Icon name="delete" size={18} />
            <span className="pv-nav-text">Trash</span>
          </button>
        </nav>

        <span className="pv-nav-section-label pv-nav-section-spaced">Workspace</span>
        <nav className="pv-nav-list" aria-label="Workspace navigation">
          <button
            type="button"
            className={`pv-nav-item ${activeTab === "roadmap" ? "active" : ""}`}
            onClick={() => setActiveTab("roadmap")}
            title="Suggestions & roadmap"
          >
            <Icon name="lightbulb" size={18} />
            <span className="pv-nav-text">Suggestions</span>
          </button>
        </nav>
      </div>

      <div className="pv-sidebar-footer">
        <span className="pv-mono pv-archive-counter">{photoCount} frames</span>
      </div>
    </aside>
  );
}
