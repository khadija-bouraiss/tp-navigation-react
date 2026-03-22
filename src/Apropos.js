function Apropos() {
    const competences = [
        "React 18", "useState", "useEffect", "React Router",
        "Rendu conditionnel", "map()", "CSS Modules", "SPA"
    ];

    return (
        <div className="contenu">
            <div className="card">
                <h3>ℹ️ À propos du projet</h3>
                <div className="apropos-content">
                    <p>
                        <strong>BirdApp</strong> est une application web développée avec <strong>React</strong>
                        dans le cadre du TP3 du cours <em>Développement Front-End moderne</em>.
                        Elle illustre les fondamentaux du développement React moderne à travers
                        un thème dédié au monde des oiseaux.
                    </p>
                   
                   
                </div>
              
            </div>
        </div>
    );
}

export default Apropos;