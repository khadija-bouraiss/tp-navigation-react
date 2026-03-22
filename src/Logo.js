import logo from './logo.jpg';

function Logo() {
    return (
        <div style={{ textAlign: 'center' }}>
            <img src={logo} alt="Logo oiseau" className="logo-img" />
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                BirdApp — La nature en React
            </p>
        </div>
    );
}

export default Logo;