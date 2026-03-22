import './App.css';
import { Routes, Route, Link } from 'react-router-dom';
import Accueil from './Accueil';
import Apropos from './Apropos';
import Contact from './Contact';
import Connexion from './Connexion';
import Notifications from './Notifications';

function App() {
  return (
    <div>
      <h1 className="titre">🐦 BirdApp — React</h1>
      <nav className="navbar">
        <Link to="/">🏠 Accueil</Link>
        <Link to="/apropos">ℹ️ À propos</Link>
        <Link to="/contact">📬 Contact</Link>
      </nav>
      <div className="contenu">
        <Connexion />
        <Notifications />
      </div>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/apropos" element={<Apropos />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default App;