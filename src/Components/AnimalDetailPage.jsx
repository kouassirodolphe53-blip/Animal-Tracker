import { useParams, useNavigate, Link } from 'react-router-dom'
import { useApp } from '../contexts/AppContext.jsx'

export default function AnimalDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { animals, strings, handleDelete, handleMarkSold, handleMarkCulled, handleReactivate } = useApp()

  const animal = animals.find((a) => a.id === id)

  if (!animal) {
    return (
      <div className="detail-page">
        <div className="detail-empty">
          <p>{strings.detailPanelEmpty || 'Animal not found'}</p>
          <button type="button" className="button-secondary" onClick={() => navigate('/dashboard')}>
            ← {strings.backButton || 'Back'}
          </button>
        </div>
      </div>
    )
  }

  const speciesLabel = strings.speciesLabels[animal.species] || animal.species
  const healthLabel = strings.healthLabels[animal.health] || animal.health
  const statusLabels = { active: strings.activeLabel || 'Active', sold: strings.soldLabel || 'Sold', culled: strings.culledLabel || 'Culled' }
  const statusClass = (animal.health || 'healthy').toLowerCase().replace(/\s+/g, '-')

  return (
    <div className="detail-page">
      <button type="button" className="button-secondary back-button" onClick={() => navigate('/dashboard')}>
        ← {strings.backButton || 'Back'}
      </button>

      <div className="detail-card">
        <div className="detail-media">
          {animal.image ? (
            <img src={animal.image} alt={animal.name} />
          ) : (
            <div className="detail-placeholder">{animal.name?.charAt(0)}</div>
          )}
        </div>

        <div className="detail-content">
          <div className="detail-header">
            <div>
              <h1>{animal.name}</h1>
              <p className="meta-text">{speciesLabel}</p>
            </div>
            <div className="detail-badges">
              <span className={`status-pill status-${statusClass}`}>{healthLabel}</span>
              <span className={`status-pill status-${animal.status}`}>{statusLabels[animal.status] || animal.status}</span>
            </div>
          </div>

          <div className="detail-fields">
            <div className="detail-field"><span>{strings.animalCardAgeLabel}</span><strong>{animal.age} yr</strong></div>
            <div className="detail-field"><span>{strings.animalCardLocationLabel}</span><strong>{animal.location}</strong></div>
            <div className="detail-field"><span>{strings.detailPanelNotesLabel || 'Last Check'}</span><strong>{animal.lastCheck}</strong></div>
          </div>

          {animal.notes && (
            <div className="detail-notes">
              <h3>{strings.detailPanelNotesLabel || 'Notes'}</h3>
              <p>{animal.notes}</p>
            </div>
          )}

          <div className="detail-actions">
            <Link to={`/animals/${animal.id}/edit`} className="button-primary">
              {strings.animalCardEdit || 'Edit'}
            </Link>
            {animal.status === 'active' ? (
              <>
                <button type="button" className="button-warning" onClick={() => { handleMarkSold(animal.id); navigate('/dashboard') }}>
                  {strings.animalCardMarkSold}
                </button>
                <button type="button" className="button-warning" onClick={() => { handleMarkCulled(animal.id); navigate('/dashboard') }}>
                  {strings.animalCardMarkCulled}
                </button>
              </>
            ) : (
              <button type="button" className="button-secondary" onClick={() => { handleReactivate(animal.id); navigate('/dashboard') }}>
                {strings.animalCardReactivate}
              </button>
            )}
            <button type="button" className="button-danger" onClick={() => { handleDelete(animal.id); navigate('/dashboard') }}>
              {strings.animalCardDelete}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
