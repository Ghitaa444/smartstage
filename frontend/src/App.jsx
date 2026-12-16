import { useEffect, useState } from 'react';
import Header from './components/Header';
import StageCard from './components/StageCard';
import StageForm from './components/StageForm';
import { getStages, getStageById, createStage, updateStage, deleteStage } from './services/stageService';

export default function App() {
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');
  const [recherche, setRecherche] = useState('');
  const [ville, setVille] = useState('');
  const [stageSelectionne, setStageSelectionne] = useState(null);
  // null = formulaire fermé, {} = ajout, objet avec id = modification
  const [formulaire, setFormulaire] = useState(null);

  async function chargerStages() {
    try {
      setStages(await getStages());
      setErreur('');
    } catch (e) {
      setErreur(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    chargerStages();
  }, []);

  async function voirDetails(id) {
    try {
      setStageSelectionne(await getStageById(id));
      setErreur('');
    } catch (e) {
      setErreur(e.message);
    }
  }

  async function enregistrer(id, donnees) {
    try {
      if (id) await updateStage(id, donnees);
      else await createStage(donnees);
      setFormulaire(null);
      setStageSelectionne(null);
      await chargerStages();
    } catch (e) {
      setErreur(e.message);
    }
  }

  async function supprimer(stage) {
    if (!window.confirm(`Supprimer « ${stage.titre} » ?`)) return;
    try {
      await deleteStage(stage.id);
      setStageSelectionne(null);
      setFormulaire(null);
      await chargerStages();
    } catch (e) {
      setErreur(e.message);
    }
  }

  const villes = [...new Set(stages.map((s) => s.ville))].sort();
  const stagesFiltres = stages.filter(
    (s) =>
      s.titre.toLowerCase().includes(recherche.toLowerCase()) && (ville === '' || s.ville === ville),
  );
  const champ = 'rounded border border-slate-300 bg-white px-4 py-2';

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold">Offres de stage</h2>
          <button onClick={() => setFormulaire({})} className="rounded bg-teal-800 px-4 py-2 text-white">
            Ajouter une offre
          </button>
        </div>

        {erreur && <p role="alert" className="mb-4 rounded bg-red-100 p-3 text-red-800">{erreur}</p>}

        {formulaire && (
          <StageForm
            key={formulaire.id ?? 'nouveau'}
            stage={formulaire.id ? formulaire : null}
            onEnregistrer={enregistrer}
            onAnnuler={() => setFormulaire(null)}
          />
        )}

        {stageSelectionne && (
          <aside className="mb-6 rounded-lg border-2 border-teal-700 bg-white p-5">
            <h3 className="text-xl font-bold">{stageSelectionne.titre}</h3>
            <p className="text-slate-600">
              {stageSelectionne.entreprise}, {stageSelectionne.ville}
            </p>
            <p className="mt-3">{stageSelectionne.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={() => setFormulaire(stageSelectionne)} className={champ}>Modifier</button>
              <button onClick={() => supprimer(stageSelectionne)} className="rounded bg-red-700 px-4 py-2 text-white">
                Supprimer
              </button>
              <button onClick={() => setStageSelectionne(null)} className={champ}>Fermer</button>
            </div>
          </aside>
        )}

        <div className="mb-4 grid gap-3 sm:grid-cols-[2fr_1fr_auto]">
          <input value={recherche} onChange={(e) => setRecherche(e.target.value)} placeholder="Rechercher par titre" className={champ} />
          <select value={ville} onChange={(e) => setVille(e.target.value)} className={champ}>
            <option value="">Toutes les villes</option>
            {villes.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
          <button onClick={() => { setRecherche(''); setVille(''); }} className={champ}>
            Réinitialiser
          </button>
        </div>

        {loading ? (
          <p>Chargement des offres...</p>
        ) : (
          <>
            <p className="mb-4 text-sm text-slate-600">{stagesFiltres.length} offre(s) trouvée(s)</p>
            {stagesFiltres.length === 0 && <p>Aucune offre trouvée.</p>}
            <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {stagesFiltres.map((s) => (
                <StageCard key={s.id} stage={s} onVoirDetails={voirDetails} />
              ))}
            </section>
          </>
        )}
      </main>
    </div>
  );
}
