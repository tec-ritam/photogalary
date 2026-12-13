import Icon from "./Icon.jsx";

export default function EmptyState({ icon = "photo_library", title, description, children }) {
  return (
    <div className="pv-empty-state">
      <div className="pv-empty-icon-wrap">
        <Icon name={icon} size={28} />
      </div>
      {title && <h3>{title}</h3>}
      {description && <p>{description}</p>}
      {children}
    </div>
  );
}
