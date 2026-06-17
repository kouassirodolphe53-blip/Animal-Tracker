import { Link } from 'react-router-dom'

export default function AnimalCard({ animal, onDelete, strings }) {
  const speciesLabel = strings.speciesLabels[animal.species] || animal.species
  const healthLabel = strings.healthLabels[animal.health] || animal.health

  const safeName = animal.name || 'Unknown'
  const safeHealth = animal.health || 'Healthy'
  const safeStatus = animal.status || 'active'
  const statusClass = safeHealth.toLowerCase().replace(/\s+/g, '-')
  const isArchived = safeStatus !== 'active'

  return (
    <article className={`animal-card ${isArchived ? 'archived' : ''}`}>
      <Link to={`/animals/${animal.id}`} className="animal-card-link">
        <div className="animal-card-media">
          {animal.image ? (
            <img src={animal.image} alt={safeName} />
          ) : (
            <div className="animal-card-placeholder">
              {safeName.charAt(0)}
            </div>
          )}
        </div>

        <div className="animal-card-header">
          <div>
            <h3>{safeName}</h3>
            <p className="meta-text">{speciesLabel}</p>
          </div>
          <span className={`status-pill status-${statusClass}`}>
            {healthLabel}
          </span>
        </div>

        <div className="animal-card-body">
          <div className="animal-field">
            <span>{strings.animalCardAgeLabel}</span>
            <strong>{animal.age} yr</strong>
          </div>
          <div className="animal-field">
            <span>{strings.animalCardLocationLabel}</span>
            <strong>{animal.location}</strong>
          </div>
          <div className="animal-field">
            <span>{strings.animalCardLastCheckLabel}</span>
            <strong>{animal.lastCheck}</strong>
          </div>
          {animal.notes && (
            <div className="animal-notes">
              <span>{strings.animalCardNotesLabel}</span>
              <p>{animal.notes}</p>
            </div>
          )}
        </div>
      </Link>

      <div className="animal-card-footer">
        <Link to={`/animals/${animal.id}/edit`} className="button-secondary button-sm">
          {strings.animalCardEdit}
        </Link>
        <button type="button" className="button-danger button-sm" onClick={() => onDelete?.(animal.id)}>
          {strings.animalCardDelete}
        </button>
      </div>
    </article>
  )
}
