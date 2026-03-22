function ListeTaches() {
    const taches = [
        { id: 1, titre: "Observer les oiseaux migrateurs", icone: "🔭" },
        { id: 2, titre: "Photographier les espèces rares", icone: "📸" },
        { id: 3, titre: "Identifier les chants d'oiseaux", icone: "🎵" },
        { id: 4, titre: "Mettre à jour la liste des espèces", icone: "📋" },
    ];

    return (
        <ul>
            {taches.map((tache) => (
                <li key={tache.id}>
                    <span>{tache.icone}</span>
                    {tache.titre}
                </li>
            ))}
        </ul>
    );
}

export default ListeTaches;