
import { useState } from 'react';
import QuizEngine from './components/QuizEngine';

type Tab = 'Accueil' | 'Jouer' | 'Défis' | 'Classement' | 'Profil';

const categories = [
  { name: 'Culture ivoirienne', emoji: '🇨🇮', color: '#FFF0D9' },
  { name: 'Nouchi', emoji: '🗣️', color: '#E9F7E9' },
  { name: 'Musique', emoji: '🎵', color: '#F3EAFE' },
  { name: 'Football', emoji: '⚽', color: '#E5F2FF' },
  { name: 'Histoire', emoji: '📚', color: '#FFF0E8' },
  { name: 'Gastronomie', emoji: '🍲', color: '#FCE8EF' },
  { name: 'Généralités', emoji: '🧠', color: '#E8F5F5' },
  { name: 'Humour', emoji: '😂', color: '#FFF5D9' },
];

const navigation: { name: Tab; icon: string }[] = [
  { name: 'Accueil', icon: '🏠' },
  { name: 'Jouer', icon: '🎮' },
  { name: 'Défis', icon: '🏆' },
  { name: 'Classement', icon: '🥇' },
  { name: 'Profil', icon: '👤' },
];

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('Accueil');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [playing, setPlaying] = useState(false);

  function startGame(category: string) {
    setSelectedCategory(category);
    setPlaying(true);
  }

  if (playing) {
    return (
      <main className="app">
        <QuizEngine
          category={selectedCategory}
          onExit={() => {
            setPlaying(false);
            setActiveTab('Jouer');
          }}
        />
      </main>
    );
  }

  function renderContent() {
    if (activeTab === 'Jouer') {
      return (
        <section className="content-section">
          <h2>🎮 Choisis ta catégorie</h2>
          <p className="section-description">
            Sélectionne un thème pour commencer ton quiz.
          </p>
          <div className="category-grid">
            {categories.map((category) => (
              <button
                className="category-card"
                key={category.name}
                style={{ backgroundColor: category.color }}
                onClick={() => startGame(category.name)}
              >
                <span className="category-emoji">{category.emoji}</span>
                <strong>{category.name}</strong>
                <small>Découvrir les questions</small>
              </button>
            ))}
          </div>
        </section>
      );
    }

    if (activeTab === 'Défis') {
      return (
        <section className="content-section">
          <h2>🏆 Défis quotidiens</h2>
          <p className="section-description">
            Relève les défis et gagne de l'expérience.
          </p>
          <div className="feature-card">
            <span className="feature-emoji">🔥</span>
            <div>
              <strong>Le défi du jour</strong>
              <p>Réponds correctement à 10 questions.</p>
              <small>Récompense : 50 XP</small>
            </div>
          </div>
          <div className="feature-card">
            <span className="feature-emoji">🎯</span>
            <div>
              <strong>Objectif quotidien</strong>
              <p>Joue à 3 parties aujourd'hui.</p>
              <small>Récompense : 30 pièces</small>
            </div>
          </div>
        </section>
      );
    }

    if (activeTab === 'Classement') {
      return (
        <section className="content-section">
          <h2>🥇 Classement</h2>
          <p className="section-description">
            Les meilleurs joueurs de la communauté.
          </p>
          <div className="feature-card">
            <span className="feature-emoji">🥇</span>
            <div>
              <strong>Classement général</strong>
              <p>Les joueurs seront classés selon leur XP.</p>
            </div>
          </div>
          <div className="feature-card">
            <span className="feature-emoji">🔥</span>
            <div>
              <strong>Classement hebdomadaire</strong>
              <p>Les joueurs les plus actifs de la semaine.</p>
            </div>
          </div>
        </section>
      );
    }

    if (activeTab === 'Profil') {
      return (
        <section className="content-section">
          <h2>👤 Mon profil</h2>
          <div className="profile-card">
            <div className="profile-avatar">🇨🇮</div>
            <h3>Joueur ivoirien</h3>
            <p>Niveau 1 · Débutant</p>
            <div className="profile-stats">
              <div><strong>0</strong><small>Parties</small></div>
              <div><strong>0</strong><small>Victoires</small></div>
              <div><strong>0</strong><small>XP</small></div>
            </div>
          </div>
        </section>
      );
    }

    return (
      <>
        <section className="welcome-card">
          <span className="welcome-tag">🇨🇮 100 % ivoirien</span>
          <h2>Wêlcome dans la famille !</h2>
          <p>
            Tu crois tout connaître ? On va vérifier !
            Prépare-toi à relever les défis.
          </p>
          <button
            className="play-button"
            onClick={() => setActiveTab('Jouer')}
          >
            Jouer maintenant <span>→</span>
          </button>
        </section>

        <section className="content-section">
          <div className="section-heading">
            <h2>🔥 Défi du jour</h2>
            <span className="section-link" onClick={() => setActiveTab('Défis')}>
              Voir tout
            </span>
          </div>
          <div className="daily-card">
            <div>
              <span className="daily-label">TON OBJECTIF</span>
              <h3>Es-tu un vrai connaisseur ?</h3>
              <p>Réponds à 10 questions et relève le défi !</p>
              <button
                className="small-play-button"
                onClick={() => setActiveTab('Jouer')}
              >
                Relever le défi
              </button>
            </div>
            <span className="daily-emoji">🎯</span>
          </div>
        </section>

        <section className="content-section">
          <div className="section-heading">
            <h2>🎮 Catégories populaires</h2>
            <span className="section-link" onClick={() => setActiveTab('Jouer')}>
              Tout voir
            </span>
          </div>
          <div className="category-grid">
            {categories.slice(0, 4).map((category) => (
              <button
                className="category-card"
                key={category.name}
                style={{ backgroundColor: category.color }}
                onClick={() => startGame(category.name)}
              >
                <span className="category-emoji">{category.emoji}</span>
                <strong>{category.name}</strong>
                <small>Découvrir les questions</small>
              </button>
            ))}
          </div>
        </section>
      </>
    );
  }

  return (
    <main className="app">
      <header className="app-header">
        <div className="brand-row">
          <img
            src={`${import.meta.env.BASE_URL}logo-tu-connais-pas.png`}
            alt="Logo TU CONNAIS PAS"
            className="brand-logo"
          />
          <div className="brand-text">
            <h1>TU CONNAIS PAS !</h1>
            <p>Tu crois tout connaître ? On va vérifier !</p>
          </div>
        </div>

        <div className="player-bar">
          <div className="player-info">
            <span className="player-avatar">🇨🇮</span>
            <div>
              <strong>Salut, champion !</strong>
              <small>Niveau 1 · Débutant</small>
            </div>
          </div>
          <div className="currency-list">
            <span>🪙 0</span>
            <span>💎 0</span>
          </div>
        </div>
      </header>

      <div className="main-content">
        {renderContent()}
      </div>

      <nav className="bottom-navigation">
        {navigation.map((item) => (
          <button
            key={item.name}
            className={`nav-item ${activeTab === item.name ? 'active' : ''}`}
            onClick={() => setActiveTab(item.name)}
          >
            <span>{item.icon}</span>
            <small>{item.name}</small>
          </button>
        ))}
      </nav>
    </main>
  );
}

export default App;
   
