import PhotoCard from "./PhotoCard.jsx";
import EmptyState from "../common/EmptyState.jsx";
import Icon from "../common/Icon.jsx";

export default function TimelineView({
  groupedPhotos,
  activePhotos,
  selectedPhotoIds,
  selectAllInGroup,
  toggleSelectPhoto,
  toggleFavorite,
  setViewingIndex,
  search,
  user,
  onUploadClick,
}) {
  if (!groupedPhotos || groupedPhotos.length === 0) {
    return (
      <EmptyState
        icon={search ? "search_off" : "photo_library"}
        title={search ? "No matching photos" : "No photos in this library"}
        description={
          search
            ? `No frames matched "${search}". Adjust your search query or clear the active category filter.`
            : "Upload photographs from your device to organize them by date and album."
        }
      >
        {user && !search && (
          <button
            type="button"
            className="pv-btn-primary pv-empty-cta"
            onClick={onUploadClick}
          >
            <Icon name="cloud_upload" size={16} />
            <span>Upload first photo</span>
          </button>
        )}
      </EmptyState>
    );
  }

  return (
    <div className="pv-timeline">
      {groupedPhotos.map((group) => {
        const allSelected = group.items.every((i) => selectedPhotoIds.has(i.id));
        return (
          <section key={group.label} className="pv-timeline-group">
            <div className="pv-group-header">
              <div className="pv-group-title-row">
                <button
                  type="button"
                  className={`pv-group-select-btn ${allSelected ? "active" : ""}`}
                  onClick={() => selectAllInGroup(group.items)}
                  title="Select all photos in this group"
                  aria-label={`Select all photos in ${group.label}`}
                >
                  <Icon
                    name={allSelected ? "check_circle" : "radio_button_unchecked"}
                    size={18}
                  />
                </button>
                <h2 className="pv-group-date">{group.label}</h2>
              </div>
              <span className="pv-mono pv-group-count">
                {group.items.length} {group.items.length === 1 ? "frame" : "frames"}
              </span>
            </div>

            <div className="pv-photo-grid">
              {group.items.map((photo, localIdx) => {
                const isSelected = selectedPhotoIds.has(photo.id);
                const globalIdx = activePhotos.findIndex((p) => p.id === photo.id);
                const frameNumber = String(localIdx + 1).padStart(2, "0");
                return (
                  <PhotoCard
                    key={photo.id}
                    photo={photo}
                    frameNumber={frameNumber}
                    isSelected={isSelected}
                    onSelect={toggleSelectPhoto}
                    onToggleFavorite={toggleFavorite}
                    onClick={() => setViewingIndex(globalIdx)}
                  />
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
