import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [stages, setStages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('http://localhost:3000/stages')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Erreur de chargement')
        }
        return response.json()
      })
      .then((data) => {
        setStages(data)
        setLoading(false)
      })
      .catch(() => {
        setError('Impossible de contacter le serveur.')
        setLoading(false)
      })
  }, [])

  return (
    <div className="container">
      <header>
        <h1>SmartStage</h1>
        <p>Découvrez les meilleures offres de stage</p>
      </header>

      <main>
        <h2>Nos offres de stage</h2>

        {loading && <p>Chargement des offres...</p>}
        {error && <p>{error}</p>}

        <div className="stages">
          {stages.map((stage) => (
            <article className="stage-card" key={stage.id}>
              <h3>{stage.titre}</h3>
              <p><strong>Entreprise :</strong> {stage.entreprise}</p>
              <p><strong>Ville :</strong> {stage.ville}</p>
              <p><strong>Domaine :</strong> {stage.domaine}</p>
              <p><strong>Durée :</strong> {stage.duree}</p>
              <p>{stage.description}</p>
            </article>
          ))}
        </div>
      </main>
    </div>
  )
}

export default App