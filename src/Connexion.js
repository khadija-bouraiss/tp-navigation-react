import { useState } from 'react';

function Connexion() {
    const [connecte, setConnecte] = useState(false);

    return (
        <div className="card">
            <h3> État de connexion</h3>
            <div className={connecte ? 'badge-connecte' : 'badge-deconnecte'}>
                {connecte ? ' Connecté' : ' Déconnecté'}
            </div>
            <br />
            <button className="btn" onClick={() => setConnecte(!connecte)}>
                {connecte ? 'Se déconnecter' : 'Se connecter'}
            </button>
        </div>
    );
}

export default Connexion;