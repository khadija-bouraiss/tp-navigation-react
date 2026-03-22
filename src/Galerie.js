import image1 from './image1.jpg';
import image2 from './image2.jpg';
import image3 from './image3.jpg';

function Galerie() {
    const images = [
        { id: 1, src: image1, alt: "Geai bleu", nom: "🐦 Geai bleu" },
        { id: 2, src: image2, alt: "Passerin arc-en-ciel", nom: "🌈 Passerin arc-en-ciel" },
        { id: 3, src: image3, alt: "Guêpier coloré", nom: "✨ Guêpier coloré" },
    ];

    return (
        <div className="card">
            <h3>🖼️ Galerie d'oiseaux</h3>
            <div className="galerie">
                {images.map((img) => (
                    <div key={img.id} className="galerie-item">
                        <img src={img.src} alt={img.alt} />
                        <div className="galerie-caption">{img.nom}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Galerie;