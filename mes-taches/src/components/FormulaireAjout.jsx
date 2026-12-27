import { useState } from 'react'

export default function FormulaireAjout({ onAjouter }) {
  const [titre, setTitre] = useState('')

  function gererSoumission(event) {
    event.preventDefault()
    const texte = titre.trim()
    if (!texte) return
    onAjouter(texte)
    setTitre('')
  }

  return (
    <form className="formulaire" onSubmit={gererSoumission}>
      <input
        type="text"
        value={titre}
        onChange={(event) => setTitre(event.target.value)}
        placeholder="Ex. : Réviser les hooks"
        aria-label="Nouvelle tâche"
      />
      <button type="submit" className="principal" disabled={!titre.trim()}>Ajouter</button>
    </form>
  )
}
