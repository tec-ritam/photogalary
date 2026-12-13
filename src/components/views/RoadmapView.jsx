import Icon from "../common/Icon.jsx";

export default function RoadmapView({
  features,
  newFeatureTitle,
  setNewFeatureTitle,
  newFeatureDesc,
  setNewFeatureDesc,
  onSubmitProposal,
  onUpvoteFeature,
}) {
  return (
    <div className="pv-roadmap-view">
      <div className="pv-view-header">
        <h1>Suggestions & roadmap</h1>
        <p>Propose capabilities for the archive or vote on planned work</p>
      </div>

      <div className="pv-feature-input-box">
        <h3>Propose a feature</h3>
        <input
          type="text"
          placeholder="Feature title"
          value={newFeatureTitle}
          onChange={(e) => setNewFeatureTitle(e.target.value)}
        />
        <textarea
          placeholder="Describe how this improves your archive workflow"
          rows={3}
          value={newFeatureDesc}
          onChange={(e) => setNewFeatureDesc(e.target.value)}
        />
        <div className="pv-feature-form-actions">
          <button
            type="button"
            className="pv-btn-primary"
            onClick={onSubmitProposal}
          >
            Submit proposal
          </button>
        </div>
      </div>

      <div className="pv-features-list">
        {features.map((feat) => (
          <div key={feat.id} className="pv-feature-card">
            <button
              type="button"
              className="pv-vote-btn"
              onClick={() => onUpvoteFeature(feat.id)}
              title="Upvote suggestion"
            >
              <Icon name="arrow_upward" size={16} />
              <span className="pv-mono">{feat.votes}</span>
            </button>
            <div className="pv-feature-info">
              <h4>{feat.title}</h4>
              <p>{feat.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
