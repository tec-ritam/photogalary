import PixVerseLogo from "../common/PixVerseLogo.jsx";
import Icon from "../common/Icon.jsx";

export default function Navbar({
  sidebarCollapsed,
  setSidebarCollapsed,
  setActiveTab,
  setSelectedCategory,
  search,
  setSearch,
  backendStatus,
  darkMode,
  setDarkMode,
  fileInputRef,
  handleFileSelect,
  user,
  userMenuOpen,
  setUserMenuOpen,
  userMenuRef,
  setProfileForm,
  setProfileModalOpen,
  setAuthMode,
  setAuthError,
  setIsAuthModalOpen,
  handleLogout,
}) {
  return (
    <header className="pv-appbar">
      <div className="pv-appbar-left">
        <button
          type="button"
          className="pv-icon-btn pv-menu-toggle"
          onClick={() => setSidebarCollapsed((c) => !c)}
          title="Toggle navigation"
          aria-label="Toggle navigation"
          aria-expanded={!sidebarCollapsed}
        >
          <Icon name="menu" size={18} />
        </button>

        <button
          type="button"
          className="pv-logo"
          onClick={() => {
            setActiveTab("photos");
            setSelectedCategory("All");
          }}
        >
          <PixVerseLogo size={26} />
          <span className="pv-logo-text">PixVerse</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="pv-search-wrapper">
        <div className="pv-search-box">
          <Icon name="search" size={16} className="pv-search-icon" />
          <input
            type="text"
            placeholder="Search photos"
            aria-label="Search photos"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              type="button"
              className="pv-search-clear"
              onClick={() => setSearch("")}
              title="Clear search"
              aria-label="Clear search"
            >
              <Icon name="close" size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Right Controls */}
      <div className="pv-appbar-right">
        <div
          className={`pv-sync-badge ${backendStatus === "online" ? "online" : "offline"}`}
          title={
            backendStatus === "online"
              ? "Cloud sync online"
              : "Offline local cache"
          }
        >
          <span
            className={`pv-status-dot ${backendStatus === "online" ? "online" : "offline"}`}
            aria-hidden="true"
          />
          <span className="pv-sync-label">
            {backendStatus === "online" ? "Synced" : "Local"}
          </span>
        </div>

        <button
          type="button"
          className="pv-icon-btn"
          onClick={() => setDarkMode(!darkMode)}
          title={darkMode ? "Switch to light paper theme" : "Switch to darkroom theme"}
          aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
        >
          <Icon name={darkMode ? "light_mode" : "dark_mode"} size={18} />
        </button>

        <button
          type="button"
          className="pv-btn-secondary pv-upload-btn"
          onClick={() => fileInputRef.current && fileInputRef.current.click()}
          title="Upload photos"
        >
          <Icon name="cloud_upload" size={16} />
          <span className="pv-upload-btn-text">Upload</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={handleFileSelect}
        />

        {user && (
          <div className="pv-user-menu-wrapper" ref={userMenuRef}>
            <button
              type="button"
              className="pv-avatar-btn"
              onClick={() => setUserMenuOpen((o) => !o)}
              title={`${user.name || user.username} (${user.email})`}
              aria-label="Account menu"
            >
              <span
                className="pv-avatar-circle"
                style={{ backgroundColor: user.avatarColor || "#b43b0e" }}
              >
                {(user.name || user.username || "P").charAt(0).toUpperCase()}
              </span>
            </button>

            {userMenuOpen && (
              <div className="pv-account-popover">
                <div className="pv-account-header">
                  <div
                    className="pv-account-avatar-large"
                    style={{ backgroundColor: user.avatarColor || "#b43b0e" }}
                  >
                    {(user.name || user.username || "P").charAt(0).toUpperCase()}
                  </div>
                  <div className="pv-account-meta">
                    <h4>{user.name || user.username}</h4>
                    <span className="pv-account-email">{user.email}</span>
                    <span className="pv-account-role">{user.role || "Member"}</span>
                  </div>
                </div>

                <div className="pv-popover-divider" />

                <button
                  type="button"
                  className="pv-popover-item"
                  onClick={() => {
                    setActiveTab("photos");
                    setSelectedCategory("My Uploads");
                    setUserMenuOpen(false);
                  }}
                >
                  <Icon name="collections" size={16} />
                  <span>My uploads</span>
                </button>

                <button
                  type="button"
                  className="pv-popover-item"
                  onClick={() => {
                    setProfileForm({
                      name: user.name || "",
                      email: user.email || "",
                      avatarColor: user.avatarColor || "#b43b0e",
                      bio: user.bio || "",
                    });
                    setProfileModalOpen(true);
                    setUserMenuOpen(false);
                  }}
                >
                  <Icon name="manage_accounts" size={16} />
                  <span>Account settings</span>
                </button>

                <button
                  type="button"
                  className="pv-popover-item"
                  onClick={() => {
                    setAuthMode("login");
                    setAuthError("");
                    setIsAuthModalOpen(true);
                    setUserMenuOpen(false);
                  }}
                >
                  <Icon name="switch_account" size={16} />
                  <span>Switch account</span>
                </button>

                <div className="pv-popover-divider" />

                <button
                  type="button"
                  className="pv-popover-item pv-logout-item"
                  onClick={handleLogout}
                >
                  <Icon name="logout" size={16} />
                  <span>Sign out</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
