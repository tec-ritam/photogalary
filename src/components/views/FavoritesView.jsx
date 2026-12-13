import EmptyState from "../common/EmptyState.jsx";
import PhotoCard from "../gallery/PhotoCard.jsx";

export default function FavoritesView({
  activePhotos,
  toggleFavorite,
  setViewingIndex,
}) {
  return (
    <div className="pv-favorites-view">
      <div className="pv-view-header">
        <h1>Favorites</h1>
        <p>Frames starred for quick reference</p>
      </div>

      {activePhotos.length > 0 ? (
        <div className="pv-photo-grid">
          {activePhotos.map((photo, idx) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              frameNumber={String(idx + 1).padStart(2, "0")}
              onToggleFavorite={toggleFavorite}
              onClick={() => setViewingIndex(idx)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="star_border"
          title="No favorites yet"
          description="Star photographs in your timeline to gather them in this view."
        />
      )}
    </div>
  );
}
