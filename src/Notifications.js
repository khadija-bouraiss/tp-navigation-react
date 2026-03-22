import { useState } from 'react';

function Notifications() {
    const [notifications, setNotifications] = useState(3);

    return (
        <div className="card">
            <h3> Notifications</h3>
            {notifications > 0 ? (
                <div className="notif-badge">
                    Vous avez <strong>{notifications}</strong> notification(s)
                </div>
            ) : (
                <div className="notif-badge" style={{ borderColor: '#27ae60', color: '#27ae60', background: '#e6f9ee' }}>
                    Aucune notification
                </div>
            )}
            <br />
            <button className="btn" onClick={() => setNotifications(n => n + 1)}>+ Ajouter</button>
            <button className="btn btn-outline" onClick={() => setNotifications(n => Math.max(0, n - 1))}>− Supprimer</button>
        </div>
    );
}

export default Notifications;