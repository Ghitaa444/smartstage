import { useState } from 'react';

const champs = [
  ['titre', 'Titre', 150],
  ['entreprise', 'Entreprise', 100],
  ['ville', 'Ville', 100],
  ['domaine', 'Domaine', 100],
  ['duree', 'Durée', 50],
];
const vide = { titre: '', entreprise: '', ville: '', domaine: '', duree: '', description: '' };

// Sert à l'ajout (stage = null) et à la modification
export default function StageForm({ stage, onEnregistrer, onAnnuler }) {
  const [valeurs, setValeurs] = useState(stage ?? vide);
  const changer = (e) => setValeurs({ ...valeurs, [e.target.name]: e.target.value });

  function envoyer(e) {
    e.preventDefault();
    const { id, ...donnees } = valeurs; // l'id ne fait pas partie du corps envoyé
    onEnregistrer(id, donnees);
  }

  const style = 'w-full rounded border border-slate-300 bg-white px-3 py-2';

  return (
    <form onSubmit={envoyer} className="mb-6 grid gap-3 rounded-lg bg-teal-50 p-5 sm:grid-cols-2">
      <h3 className="text-xl font-bold sm:col-span-2">
        {stage ? 'Modifier l’offre' : 'Ajouter une offre'}
      </h3>
      {champs.map(([nom, label, max]) => (
        <label key={nom} className="text-sm">
          {label}
          <input name={nom} value={valeurs[nom]} onChange={changer} maxLength={max} required className={style} />
        </label>
      ))}
      <label className="text-sm sm:col-span-2">
        Description
        <textarea name="description" value={valeurs.description} onChange={changer} required rows="3" className={style} />
      </label>
      <div className="flex gap-2 sm:col-span-2">
        <button className="rounded bg-teal-800 px-4 py-2 text-white">Enregistrer</button>
        <button type="button" onClick={onAnnuler} className="rounded border border-slate-400 px-4 py-2">
          Annuler
        </button>
      </div>
    </form>
  );
}
