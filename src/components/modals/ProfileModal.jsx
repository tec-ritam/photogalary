import Icon from "../common/Icon.jsx";

const AVATAR_COLORS = [
  "#b43b0e",
  "#1f1b16",
  "#2d5a43",
  "#1e4e79",
  "#6b4c35",
  "#52525b",
  "#8c3b2b",
  "#3b4d3b",
];

export default function ProfileModal({
  isOpen,
  user,
  profileForm,
  setProfileForm,
  profileLoading,
  profileMsg,
  photosCount = 0,
  favoritesCount = 0,
  albumsCount = 0,
  onSubmit,
  onClose,
}) {
  if (!isOpen || !user) return null;

  return (
    <div className="pv-modal-backdrop" onClick={onClose}>
      <div
        className="pv-modal-card pv-profile-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pv-modal-header">
          <h3>Account settings</h3>
          <button
            type="button"
            className="pv-icon-btn"
            onClick={onClose}
            aria-label="Close settings"
          >
            <Icon name="close" size={18} />
          </button>
        </div>

        <div className="pv-profile-banner">
          <div
            className="pv-profile-avatar-large"
            style={{
              backgroundColor:
                profileForm.avatarColor || user.avatarColor || "#b43b0e",
            }}
          >
            {(profileForm.name || user.name || user.username || "P")
              .charAt(0)
              .toUpperCase()}
          </div>
          <div className="pv-profile-banner-info">
            <h4>{user.name || user.username}</h4>
            <span className="pv-account-email">{user.email}</span>
            <span className="pv-account-role">{user.role || "Member"}</span>
          </div>
        </div>

        <div className="pv-profile-stats-grid">
          <div className="pv-profile-stat-box">
            <span className="pv-mono pv-stat-num">{photosCount}</span>
            <span className="pv-stat-lbl">Photos</span>
          </div>
          <div className="pv-profile-stat-box">
            <span className="pv-mono pv-stat-num">{favoritesCount}</span>
            <span className="pv-stat-lbl">Favorites</span>
          </div>
          <div className="pv-profile-stat-box">
            <span className="pv-mono pv-stat-num">{albumsCount}</span>
            <span className="pv-stat-lbl">Albums</span>
          </div>
        </div>

        {profileMsg && (
          <div className="pv-auth-alert error" role="alert">
            <Icon name="alert" size={16} />
            <span>{profileMsg}</span>
          </div>
        )}

        <form onSubmit={onSubmit} className="pv-profile-edit-form">
          <div className="pv-field">
            <label htmlFor="prof-name">Display name</label>
            <div className="pv-input-box">
              <input
                id="prof-name"
                type="text"
                required
                value={profileForm.name}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, name: e.target.value })
                }
              />
            </div>
          </div>

          <div className="pv-field">
            <label htmlFor="prof-email">Email address</label>
            <div className="pv-input-box">
              <input
                id="prof-email"
                type="email"
                required
                value={profileForm.email}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, email: e.target.value })
                }
              />
            </div>
          </div>

          <div className="pv-field">
            <label>Avatar swatch</label>
            <div className="pv-swatches">
              {AVATAR_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`pv-swatch ${
                    profileForm.avatarColor === c ? "active" : ""
                  }`}
                  style={{ backgroundColor: c }}
                  onClick={() =>
                    setProfileForm({ ...profileForm, avatarColor: c })
                  }
                  aria-label={`Select color ${c}`}
                >
                  {profileForm.avatarColor === c && <Icon name="check" size={14} />}
                </button>
              ))}
            </div>
          </div>

          <div className="pv-modal-actions">
            <button
              type="button"
              className="pv-btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="pv-btn-primary"
              disabled={profileLoading}
            >
              {profileLoading ? "Saving" : "Save changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
