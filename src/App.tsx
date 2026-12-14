
import { useState } from 'react';

function App() {
  const [message, setMessage] = useState('');

  return (
    <main className="app">
      <header className="app-header">
        <img
          src={`${import.meta.env.BASE_URL}logo-tu-connais-pas.png`}
          alt="Logo officiel TU CONNAIS PAS"
          className="brand-logo"
        />

        <p className="slogan">
          Tu crois tout connaître ? On va vérifier !
        </p>
      </header>

      <section className="welcome">
        <span className="welcome-tag">
          100 % ivoirien
        </span>

        <h2>Bienvenue dans le jeu !</h2>

        <p>
          Prépare-toi à tester tes connaissances,
          relever des défis et t'amuser avec tes amis.
        </p>

        <button
          className="play-button"
          onClick={() =>
            setMessage('Les jeux arrivent très bientôt !')
          }
        >
          Jouer maintenant
        </button>

        {message && (
          <p className="welcome-message">
            {message}
          </p>
        )}
      </section>

      <footer className="app-footer">
        <p>Orange · Blanc · Vert</p>
        <p>Une aventure 100 % ivoirienne.</p>
      </footer>
    </main>
  );
}

export default App;
