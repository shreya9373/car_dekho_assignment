import {
  FUEL_TYPES,
  TRANSMISSIONS,
  BODY_TYPES,
  PRIORITIES,
} from '../constants/formOptions';

function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

function RecommendationForm({ form, onChange, onSubmit, loading }) {
  return (
    <form className="form-card" onSubmit={onSubmit}>
      <div className="form-grid">
        <label className="field">
          <span>Budget (INR)</span>
          <input
            type="number"
            name="budget"
            value={form.budget}
            onChange={onChange}
            placeholder="e.g. 1500000"
            min="1"
            required
          />
        </label>

        <label className="field">
          <span>Fuel Type</span>
          <select name="fuelType" value={form.fuelType} onChange={onChange} required>
            {FUEL_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Family Size</span>
          <input
            type="number"
            name="familySize"
            value={form.familySize}
            onChange={onChange}
            placeholder="e.g. 5"
            min="1"
            max="12"
            required
          />
        </label>

        <label className="field">
          <span>Transmission</span>
          <select
            name="transmissionPreference"
            value={form.transmissionPreference}
            onChange={onChange}
            required
          >
            {TRANSMISSIONS.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Body Type</span>
          <select
            name="bodyTypePreference"
            value={form.bodyTypePreference}
            onChange={onChange}
            required
          >
            {BODY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Safety Priority</span>
          <select name="safetyPriority" value={form.safetyPriority} onChange={onChange} required>
            {PRIORITIES.map((priority) => (
              <option key={priority.value} value={priority.value}>
                {priority.label}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Mileage Priority</span>
          <select name="mileagePriority" value={form.mileagePriority} onChange={onChange} required>
            {PRIORITIES.map((priority) => (
              <option key={priority.value} value={priority.value}>
                {priority.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button type="submit" className="submit-btn" disabled={loading}>
        {loading ? 'Finding recommendations...' : 'Get Recommendations'}
      </button>
    </form>
  );
}

function ScoreBar({ label, score }) {
  return (
    <div className="score-row">
      <div className="score-label">
        <span>{label}</span>
        <span>{score}% match</span>
      </div>
      <div className="score-track">
        <div className="score-fill" style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}

function RecommendationCard({ item, rank }) {
  return (
    <article className="result-card">
      <div className="result-header">
        <div>
          <span className="rank-badge">#{rank}</span>
          <h3>
            {item.make} {item.model} — {item.variantName}
          </h3>
          <p className="result-meta">
            {item.bodyType} · {item.fuelType} · {item.transmission}
          </p>
        </div>
        <div className="score-badge">{item.finalScore}% match</div>
      </div>

      <div className="result-details">
        <div>
          <span>Price</span>
          <strong>{formatCurrency(item.price)}</strong>
        </div>
        <div>
          <span>Mileage</span>
          <strong>{item.mileage ?? 'N/A'} km/l</strong>
        </div>
        <div>
          <span>Safety</span>
          <strong>{item.safetyRating ?? 'N/A'} / 5</strong>
        </div>
        <div>
          <span>Seating</span>
          <strong>{item.seatingCapacity ?? 'N/A'}</strong>
        </div>
      </div>

      <div className="breakdown">
        <ScoreBar label="Budget" score={item.breakdown.budget.score} />
        <ScoreBar label="Safety" score={item.breakdown.safety.score} />
        <ScoreBar label="Mileage" score={item.breakdown.mileage.score} />
        <ScoreBar label="Transmission" score={item.breakdown.transmission.score} />
        <ScoreBar label="Body Type" score={item.breakdown.bodyType.score} />
      </div>
    </article>
  );
}

function RecommendationResults({ result }) {
  if (!result) return null;

  if (result.recommendations.length === 0) {
    return (
      <section className="results-section">
        <div className="empty-state">
          <h2>No matches found</h2>
          <p>{result.message || 'Try adjusting your budget, fuel type, or family size.'}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="results-section">
      <div className="results-header">
        <h2>Top {result.count} Recommendations</h2>
        <p>
          Found {result.totalCandidates} matching vehicle{result.totalCandidates !== 1 ? 's' : ''} in your criteria
        </p>
      </div>

      <div className="results-list">
        {result.recommendations.map((item, index) => (
          <RecommendationCard key={item.variantId} item={item} rank={index + 1} />
        ))}
      </div>
    </section>
  );
}

export { RecommendationForm, RecommendationResults };
