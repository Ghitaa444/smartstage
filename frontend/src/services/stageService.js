const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/stages';

// Fonction commune : envoie la requête et transforme les erreurs en messages
async function requete(url, options) {
  let response;
  try {
    response = await fetch(url, options);
  } catch {
    throw new Error('Serveur indisponible. Vérifiez que le backend est démarré.');
  }
  if (response.status === 404) throw new Error('Offre introuvable.');
  if (!response.ok) throw new Error('La requête a échoué. Vérifiez les champs saisis.');
  return response.json();
}

const json = (method, body) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

export const getStages = () => requete(API_URL);
export const getStageById = (id) => requete(`${API_URL}/${id}`);
export const createStage = (stage) => requete(API_URL, json('POST', stage));
export const updateStage = (id, stage) => requete(`${API_URL}/${id}`, json('PATCH', stage));
export const deleteStage = (id) => requete(`${API_URL}/${id}`, { method: 'DELETE' });
