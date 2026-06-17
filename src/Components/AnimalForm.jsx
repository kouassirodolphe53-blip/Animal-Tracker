import { useEffect, useState } from 'react'

const emptyAnimal = {
  id: '',
  name: '',
  species: 'Cow',
  age: 1,
  status: 'active',
  location: 'Pasture',
  health: 'Healthy',
  lastCheck: new Date().toISOString().slice(0, 10),
  image: '',
  notes: '',
}

const initialErrors = {
  name: '',
  age: '',
  location: '',
  lastCheck: '',
}

export default function AnimalForm({ animal, onSave, onCancel, strings }) {
  const [form, setForm] = useState(emptyAnimal)
  const [errors, setErrors] = useState(initialErrors)
  const [touched, setTouched] = useState({})

  useEffect(() => {
    if (animal) {
      setForm({ ...animal })
      return
    }
    setForm(emptyAnimal)
    setErrors(initialErrors)
    setTouched({})
  }, [animal])

  function handleChange(event) {
    const { name, value } = event.target
    const newValue = name === 'age' ? Number(value) : value
    setForm((current) => ({ ...current, [name]: newValue }))

    // Validation en direct (après first touch)
    if (touched[name]) {
      validateField(name, newValue)
    }
  }

  function handleBlur(event) {
    const { name, value } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
    validateField(name, name === 'age' ? Number(value) : value)
  }

  function validateField(name, value) {
    let error = ''
    switch (name) {
      case 'name':
        if (!value || !String(value).trim()) error = strings.formValidationNameRequired || 'Name is required'
        else if (String(value).trim().length < 2) error = strings.formValidationNameMin || 'Name must be at least 2 characters'
        break
      case 'age':
        if (value === '' || value === null || isNaN(value)) error = strings.formValidationAgeRequired || 'Age is required'
        else if (Number(value) < 0) error = strings.formValidationAgePositive || 'Age must be a positive number'
        else if (Number(value) > 50) error = strings.formValidationAgeMax || 'Age cannot exceed 50 years'
        break
      case 'location':
        if (!value || !String(value).trim()) error = strings.formValidationLocationRequired || 'Location is required'
        break
      case 'lastCheck':
        if (!value) error = strings.formValidationDateRequired || 'Last check date is required'
        break
    }
    setErrors((current) => ({ ...current, [name]: error }))
    return !error
  }

  function validateForm() {
    const fields = ['name', 'age', 'location', 'lastCheck']
    const newErrors = {}
    let valid = true

    fields.forEach((field) => {
      const value = field === 'age' ? form.age : form[field]
      const error = validateFieldDirect(field, value)
      newErrors[field] = error
      if (error) valid = false
    })

    setErrors(newErrors)
    setTouched({ name: true, age: true, location: true, lastCheck: true })
    return valid
  }

  function validateFieldDirect(name, value) {
    switch (name) {
      case 'name':
        if (!value || !String(value).trim()) return strings.formValidationNameRequired || 'Name is required'
        if (String(value).trim().length < 2) return strings.formValidationNameMin || 'Name must be at least 2 characters'
        return ''
      case 'age':
        if (value === '' || value === null || isNaN(value)) return strings.formValidationAgeRequired || 'Age is required'
        if (Number(value) < 0) return strings.formValidationAgePositive || 'Age must be a positive number'
        if (Number(value) > 50) return strings.formValidationAgeMax || 'Age cannot exceed 50 years'
        return ''
      case 'location':
        if (!value || !String(value).trim()) return strings.formValidationLocationRequired || 'Location is required'
        return ''
      case 'lastCheck':
        if (!value) return strings.formValidationDateRequired || 'Last check date is required'
        return ''
      default:
        return ''
    }
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      setForm((current) => ({ ...current, image: reader.result || '' }))
    }
    reader.readAsDataURL(file)
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!validateForm()) return

    onSave({
      ...form,
      id: form.id || String(Date.now()),
      status: form.status || 'active',
      lastCheck: form.lastCheck || new Date().toISOString().slice(0, 10),
    })
    if (!animal) {
      setForm(emptyAnimal)
      setErrors(initialErrors)
      setTouched({})
    }
  }

  return (
    <form className="animal-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label>
          {strings.animalFormNameLabel} <span className="required">*</span>
          <input
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            onBlur={handleBlur}
            className={errors.name && touched.name ? 'input-error' : ''}
            placeholder="e.g. Bella"
          />
          {errors.name && touched.name && <span className="field-error">{errors.name}</span>}
        </label>
        <label>
          {strings.animalFormSpeciesLabel}
          <select name="species" value={form.species} onChange={handleChange}>
            {strings.speciesOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="form-row">
        <label>
          {strings.animalFormAgeLabel} <span className="required">*</span>
          <input
            name="age"
            type="number"
            min="0"
            max="50"
            value={form.age}
            onChange={handleChange}
            onBlur={handleBlur}
            className={errors.age && touched.age ? 'input-error' : ''}
          />
          {errors.age && touched.age && <span className="field-error">{errors.age}</span>}
        </label>
        <label>
          {strings.animalFormLocationLabel} <span className="required">*</span>
          <input
            name="location"
            type="text"
            value={form.location}
            onChange={handleChange}
            onBlur={handleBlur}
            className={errors.location && touched.location ? 'input-error' : ''}
            placeholder="e.g. North Pasture"
          />
          {errors.location && touched.location && <span className="field-error">{errors.location}</span>}
        </label>
      </div>

      <div className="form-row">
        <label>
          {strings.animalFormHealthLabel}
          <select name="health" value={form.health} onChange={handleChange}>
            {strings.healthOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>
        <label>
          {strings.animalFormLastCheckLabel} <span className="required">*</span>
          <input
            name="lastCheck"
            type="date"
            value={form.lastCheck}
            onChange={handleChange}
            onBlur={handleBlur}
            className={errors.lastCheck && touched.lastCheck ? 'input-error' : ''}
          />
          {errors.lastCheck && touched.lastCheck && <span className="field-error">{errors.lastCheck}</span>}
        </label>
      </div>

      <div className="form-row full-width">
        <label>
          {strings.animalFormPhotoLabel}
          <div className="photo-upload">
            <input type="file" accept="image/*" onChange={handleFileChange} />
            <span className="photo-hint">{strings.animalFormPhotoHint}</span>
          </div>
        </label>
        {form.image && (
          <div className="photo-preview">
            <img src={form.image} alt="preview" />
          </div>
        )}
      </div>

      <div className="form-row full-width">
        <label>
          {strings.animalFormNotesLabel}
          <textarea
            name="notes"
            rows="3"
            value={form.notes}
            onChange={handleChange}
            placeholder={strings.animalFormNotesPlaceholder || 'Enter relevant details'}
          />
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" className="button-primary">{strings.animalFormSaveButton}</button>
        <button type="button" className="button-secondary" onClick={onCancel}>{strings.animalFormCancelButton}</button>
      </div>
    </form>
  )
}
