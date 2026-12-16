export default function StageCard({ stage, onVoirDetails }) {
  return (
    <article
      onClick={() => onVoirDetails(stage.id)}
      className="flex cursor-pointer flex-col rounded-lg border-l-4 border-teal-700 bg-white p-5 shadow-sm hover:shadow-md"
    >
      <h3 className="text-lg font-semibold">{stage.titre}</h3>
      <p className="text-slate-600">{stage.entreprise}, {stage.ville}</p>
      <p className="mt-3 text-sm">{stage.domaine}</p>
      <p className="text-sm">Durée : {stage.duree}</p>
      <button
        onClick={(e) => {
          e.stopPropagation(); // évite de charger deux fois (bouton + carte)
          onVoirDetails(stage.id);
        }}
        className="mt-4 self-start rounded bg-teal-800 px-4 py-2 text-sm text-white hover:bg-teal-900"
      >
        Voir les détails
      </button>
    </article>
  );
}
