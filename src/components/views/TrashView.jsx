import EmptyState from "../common/EmptyState.jsx";
import Icon from "../common/Icon.jsx";

export default function TrashView({
  activePhotos,
  restorePhoto,
  permanentlyDeletePhoto,
}) {
  return (
    <div className="pv-trash-view">
      <div className="pv-view-header">
        <h1>Trash</h1>
        <p>Deleted items stay recoverable until you remove them permanently</p>
      </div>

      {activePhotos.length > 0 ? (
        <div className="pv-photo-grid">
          {activePhotos.map((photo) => (
            <div key={photo.id} className="pv-photo-card pv-trashed-card">
              <img src={photo.url} alt={photo.title} />
              <div className="pv-trash-actions">
                <button
                  type="button"
                  className="pv-btn-restore"
                  onClick={(e) => {
                    e.stopPropagation();
                    restorePhoto(photo.id, e);
                  }}
                  title="Restore photo"
                >
                  <Icon name="restore" size={14} />
                  <span>Restore</span>
                </button>
                <button
                  type="button"
                  className="pv-btn-delete-perm"
                  onClick={(e) => {
                    e.stopPropagation();
                    permanentlyDeletePhoto(photo.id, e);
                  }}
                  title="Delete permanently"
                >
                  <Icon name="delete_forever" size={14} />
                  <span>Delete</span>
                </button>
              </div>
              <div className="pv-photo-bottom-info">
                <span className="pv-photo-title">{photo.title}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon="delete_outline"
          title="Trash is empty"
          description="Photographs you delete remain here until permanently erased."
        />
      )}
    </div>
  );
}
