import { useMemo, useState } from 'react'
import AnimalCard from './AnimalCard.jsx'
import AnimalForm from './AnimalForm.jsx'
import { useApp } from '../contexts/AppContext.jsx'

export default function AnimalTracker() {
  // ✅ On récupère tout depuis useApp() au lieu des props
  const {
    animals,
    strings,
    handleSave,
    handleDelete,
    handleReset,
  } = useApp()

  const [search, setSearch] = useState('')
  const [speciesFilter, setSpeciesFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [activeAnimal, setActiveAnimal] = useState(null)
  const [animalStatusFilter, setAnimalStatusFilter] = useState('All')

  const filteredAnimals = useMemo(() => {
    return animals.filter((animal) => {
      const matchesSearch =
        animal.name.toLowerCase().includes(search.toLowerCase()) ||
        (animal.location || '').toLowerCase().includes(search.toLowerCase())
      const matchesSpecies = speciesFilter === 'All' || animal.species === speciesFilter
      const matchesHealth = statusFilter === 'All' || animal.health === statusFilter
      const matchesAnimalStatus = animalStatusFilter === 'All' || animal.status === animalStatusFilter
      return matchesSearch && matchesSpecies && matchesHealth && matchesAnimalStatus
    })
  }, [animals, search, speciesFilter, statusFilter, animalStatusFilter])

  const counts = useMemo(() => {
    const speciesCount = {}
    const healthCount = {}
    const statusCount = {}

    animals.forEach((animal) => {
      const speciesKey = (animal.species || 'Unknown').toString().trim()
      const healthKey = (animal.health || 'Unknown').toString().trim()
      const statusKey = (animal.status || 'Unknown').toString().trim()

      if (speciesKey) speciesCount[speciesKey] = (speciesCount[speciesKey] || 0) + 1
      if (healthKey) healthCount[healthKey] = (healthCount[healthKey] || 0) + 1
      if (statusKey) statusCount[statusKey] = (statusCount[statusKey] || 0) + 1
    })

    return {
      total: animals.length,
      speciesCount,
      healthCount,
      statusCount,
    }
  }, [animals])

  const allLabel = strings.speciesOptions?.[0]?.label || 'All'
  const animalStatusAllLabel = strings.animalStatusOptions?.[0]?.label || allLabel

  const availableSpeciesOptions = useMemo(() => {
    const dynamic = Object.keys(counts.speciesCount || {}).map((species) => ({
      value: species,
      label: strings.speciesLabels?.[species] || species,
    }))
    const existing = new Set(dynamic.map((option) => option.value))
    const fallback = (strings.speciesOptions || [])
      .filter((option) => option.value !== 'All' && !existing.has(option.value))
    return [...dynamic.sort((a, b) => a.label.localeCompare(b.label)), ...fallback]
  }, [counts.speciesCount, strings])

  const availableHealthOptions = useMemo(() => {
    const dynamic = Object.keys(counts.healthCount || {}).map((health) => ({
      value: health,
      label: strings.healthLabels?.[health] || health,
    }))
    const existing = new Set(dynamic.map((option) => option.value))
    const fallback = (strings.healthOptions || [])
      .filter((option) => option.value !== 'All' && !existing.has(option.value))
    return [...dynamic.sort((a, b) => a.label.localeCompare(b.label)), ...fallback]
  }, [counts.healthCount, strings])

  const availableStatusOptions = useMemo(() => {
    const dynamic = Object.keys(counts.statusCount || {}).map((status) => ({
      value: status,
      label: strings.animalStatusOptions?.find((option) => option.value === status)?.label || status,
    }))
    const existing = new Set(dynamic.map((option) => option.value))
    const fallback = (strings.animalStatusOptions || [])
      .filter((option) => option.value !== 'All' && !existing.has(option.value))
    return [...dynamic.sort((a, b) => a.label.localeCompare(b.label)), ...fallback]
  }, [counts.statusCount, strings])

  const speciesFilterOptions = useMemo(() => [
    { value: 'All', label: allLabel },
    ...availableSpeciesOptions,
  ], [allLabel, availableSpeciesOptions])

  const healthFilterOptions = useMemo(() => [
    { value: 'All', label: allLabel },
    ...availableHealthOptions,
  ], [allLabel, availableHealthOptions])

  const animalStatusFilterOptions = useMemo(() => [
    { value: 'All', label: animalStatusAllLabel },
    ...availableStatusOptions,
  ], [animalStatusAllLabel, availableStatusOptions])

  const summaryCards = useMemo(() => {
    const speciesCards = Object.entries(counts.speciesCount || {}).sort(([a], [b]) => a.localeCompare(b)).map(([species, value]) => ({
      label: strings.speciesLabels?.[species] || species,
      value,
    }))

    const healthCards = Object.entries(counts.healthCount || {}).sort(([a], [b]) => a.localeCompare(b)).map(([health, value]) => ({
      label: strings.healthLabels?.[health] || health,
      value,
    }))

    return [
      { label: strings.totalAnimalsLabel, value: counts.total },
      ...speciesCards,
      ...healthCards,
    ]
  }, [counts, strings])

  function handleEdit(animal) {
    if (!animal) return
    setActiveAnimal({
      ...animal,
      health: animal.health || 'Healthy',
      name: animal.name || 'Unknown',
    })
  }

  return (
    <main className="tracker-page">
      <section className="tracker-header">
        <div>
          <p className="eyebrow">{strings.trackerHeaderEyebrow}</p>
          <h1>{strings.trackerHeaderTitle}</h1>
          <p className="intro">{strings.trackerHeaderIntro}</p>
          <button type="button" className="button-secondary reset-button" onClick={handleReset}>
            {strings.resetAnimalsButton}
          </button>
        </div>
        <div className="summary-boxes">
          {summaryCards.map((card) => (
            <div key={card.label} className="summary-card">
              <span>{card.label}</span>
              <strong>{card.value}</strong>
            </div>
          ))}
        </div>
      </section>

      <div className="tracker-grid">
        <section className="tracker-list panel">
          <div className="panel-header">
            <div>
              <h2>{strings.trackerRegistryTitle}</h2>
              <p>{strings.trackerRegistryText}</p>
            </div>
            <div className="filters-row">
              <label>
                {strings.searchLabel}
                <input
                  type="search"
                  placeholder={strings.searchPlaceholder}
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </label>
              <label>
                {strings.speciesLabel}
                <select value={speciesFilter} onChange={(event) => setSpeciesFilter(event.target.value)}>
                  {strings.speciesOptions.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </label>
              <label>
                {strings.statusLabel}
                <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                  {healthFilterOptions.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </label>
              <label>
                {strings.animalStatusLabel}
                <select value={animalStatusFilter} onChange={(event) => setAnimalStatusFilter(event.target.value)}>
                  {animalStatusFilterOptions.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {filteredAnimals.length > 0 ? (
            <div className="animal-grid">
              {filteredAnimals.map((animal) => (
                <AnimalCard
                  key={animal.id}
                  animal={animal}
                  strings={strings}
                  onDelete={() => handleDelete(animal.id)}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>{strings.emptyStateTitle}</h3>
              <p>{strings.emptyStateText}</p>
            </div>
          )}
        </section>

        <aside className="tracker-form-panel panel">
          <div>
            <h2>{activeAnimal ? strings.formEditTitle : strings.formAddTitle}</h2>
            <p>{strings.formDescription}</p>
          </div>
          <AnimalForm
            animal={activeAnimal}
            onSave={handleSave}
            onCancel={() => setActiveAnimal(null)}
            strings={strings}
          />
        </aside>
      </div>
    </main>
  )
}