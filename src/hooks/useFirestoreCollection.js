import { useState, useEffect, useCallback } from 'react'
import { doc, setDoc, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase.js'

/**
 * Custom Hook : Synchronise une collection Firestore avec l'état React.
 * 
 * @param {string} collectionName - Nom de la collection (ex: 'animals')
 * @param {string} docId - ID du document (ex: userId)
 * @param {Array} fallback - Données par défaut
 * @param {Function} onLocalSave - Callback de sauvegarde locale (localStorage)
 * @returns {{ data: Array, loading: boolean, error: string|null, save: Function, remove: Function, reset: Function }}
 */
export default function useFirestoreCollection(collectionName, docId, fallback = [], onLocalSave) {
  const [data, setData] = useState(() => typeof fallback === 'function' ? fallback() : fallback)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const docRef = docId ? doc(db, collectionName, docId) : null

  // Écoute en temps réel Firestore
  useEffect(() => {
    if (!docRef) {
      setLoading(false)
      return () => {} // keine cleanup nötig
    }

    const unsub = onSnapshot(
      docRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const items = snapshot.data().items || []
          setData(items)
          if (onLocalSave) onLocalSave(items)
        } else {
          // Initialiser Firestore avec les données locales
          const initial = typeof fallback === 'function' ? fallback() : fallback
          setDoc(docRef, { items: initial }).catch((err) => setError(err.message))
          setData(initial)
        }
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )

    return () => unsub()
  }, [collectionName, docId])

  // Ajouter ou mettre à jour
  const save = useCallback((item) => {
    if (!docRef) return
    setData((current) => {
      const found = current.find((i) => i.id === item.id)
      const updated = found
        ? current.map((i) => (i.id === item.id ? item : i))
        : [item, ...current]
      setDoc(docRef, { items: updated }).catch((err) => setError(err.message))
      return updated
    })
  }, [docRef])

  // Supprimer
  const remove = useCallback((id) => {
    if (!docRef) return
    setData((current) => {
      const updated = current.filter((i) => i.id !== id)
      setDoc(docRef, { items: updated }).catch((err) => setError(err.message))
      return updated
    })
  }, [docRef])

  // Réinitialiser
  const reset = useCallback(() => {
    if (!docRef) return
    const initial = typeof fallback === 'function' ? fallback() : fallback
    setData(initial)
    setDoc(docRef, { items: initial }).catch((err) => setError(err.message))
  }, [docRef, fallback])

  return { data, loading, error, save, remove, reset }
}
