import Icon from "../common/Icon.jsx";

export default function Sidebar({
  sidebarCollapsed,
  onCloseMobileDrawer,
  activeTab,
  setActiveTab,
  selectedCategory,
  setSelectedCategory,
  photoCount = 0,
}) {
  const selectNav = (tab, category = null) => {
    setActiveTab(tab);
    if (category !== null) {
      setSelectedCategory(category);
    }
    onCloseMobileDrawer?.();
  };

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
            onClick={() => selectNav("photos", "All")}
            title="Photos"
          >
            <Icon name="photo_library" size={18} />
            <span className="pv-nav-text">Photos</span>
          </button>

          <button
            type="button"
            className={`pv-nav-item ${activeTab === "explore" ? "active" : ""}`}
            onClick={() => selectNav("explore")}
            title="Explore"
          >
            <Icon name="explore" size={18} />
            <span className="pv-nav-text">Explore</span>
          </button>

          <button
            type="button"
            className={`pv-nav-item ${activeTab === "favorites" ? "active" : ""}`}
            onClick={() => selectNav("favorites", "All")}
            title="Favorites"
          >
            <Icon name="star_border" size={18} />
            <span className="pv-nav-text">Favorites</span>
          </button>

          <button
            type="button"
            className={`pv-nav-item ${activeTab === "albums" ? "active" : ""}`}
            onClick={() => selectNav("albums")}
            title="Albums"
          >
            <Icon name="photo_album" size={18} />
            <span className="pv-nav-text">Albums</span>
          </button>

          <button
            type="button"
            className={`pv-nav-item ${activeTab === "trash" ? "active" : ""}`}
            onClick={() => selectNav("trash", "All")}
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
            onClick={() => selectNav("roadmap")}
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
