import { languageOptions } from '../translations.js'

export default function LanguageToggle({ language, onChange }) {
  const currentIndex = languageOptions.findIndex((item) => item.code === language)
  const nextIndex = (currentIndex + 1) % languageOptions.length
  const nextLanguage = languageOptions[nextIndex]

  return (
    <button
      type="button"
      className="language-button"
      onClick={() => onChange(nextLanguage.code)}
      aria-label={`Switch language to ${nextLanguage.label}`}
      title={`Switch language to ${nextLanguage.label}`}
    >
      <span>{language.toUpperCase()}</span>
    </button>
  )
}
