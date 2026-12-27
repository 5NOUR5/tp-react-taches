const options = [
  { valeur: 'toutes', libelle: 'Toutes' },
  { valeur: 'actives', libelle: 'À faire' },
  { valeur: 'terminees', libelle: 'Terminées' },
]

export default function Filtres({ filtre, onChanger }) {
  return (
    <div className="filtres">
      {options.map(({ valeur, libelle }) => (
        <button
          key={valeur}
          className={filtre === valeur ? 'actif' : ''}
          onClick={() => onChanger(valeur)}
        >
          {libelle}
        </button>
      ))}
    </div>
  )
}
