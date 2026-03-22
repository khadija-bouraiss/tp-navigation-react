import ListeTaches from './ListeTaches';
import Logo from './Logo';
import LecteurAudio from './LecteurAudio';
import ListeCourses from './ListeCourses';
import Galerie from './Galerie';

function Accueil() {
    return (
        <div className="contenu">
            <div className="card">
                <h3> Bienvenue sur BirdApp</h3>
                <Logo />
                <LecteurAudio />
            </div>
            <div className="card">
                <h3>📋 Tâches React</h3>
                <ListeTaches />
            </div>
            <div className="card">
                <h3>🛒 Liste de courses</h3>
                <ListeCourses articles={[
                    "🌾 Graines de tournesol",
                    "🌿 Millet blanc",
                    "🪱 Vers de farine séchés",
                    "🥜 Cacahuètes sans sel",
                    "🫐 Baies sauvages",
                    "💧 Eau fraîche",
                ]} />

            </div>
            <Galerie />
        </div>
    );
}

export default Accueil;