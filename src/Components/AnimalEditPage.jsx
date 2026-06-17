import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../contexts/AppContext.jsx'
import AnimalForm from './AnimalForm.jsx'

export default function AnimalEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { animals, strings, handleSave, handleDelete } = useApp()

  const animal = id ? animals.find((a) => a.id === id) : null
  const isEdit = Boolean(id && animal)

  function onSave(updatedAnimal) {
    handleSave(updatedAnimal)
    navigate(isEdit ? `/animals/${updatedAnimal.id}` : '/dashboard')
  }

  function onCancel() {
    if (isEdit) {
      navigate(`/animals/${id}`)
    } else {
      navigate('/dashboard')
    }
  }

  return (
    <div className="edit-page">
      <button type="button" className="button-secondary back-button" onClick={onCancel}>
        ← {strings.backButton || 'Back'}
      </button>

      <div className="edit-form-container">
        <h1>{isEdit ? strings.formEditTitle : strings.formAddTitle}</h1>
        <p>{strings.formDescription}</p>

        <AnimalForm
          animal={animal || null}
          onSave={onSave}
          onCancel={onCancel}
          strings={strings}
        />
      </div>
    </div>
  )
}
