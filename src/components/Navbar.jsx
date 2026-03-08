import { Link, useLocation } from 'react-router-dom';
import { Zap, X, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);

    const links = [
        { to: '/', label: 'Home' },
        { to: '/browse', label: 'Browse Skills' },
    ];

    const isActive = (path) => {
        if (path === '/') return location.pathname === '/';
        return location.pathname.startsWith(path);
    };

    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <Link to="/" className="navbar-logo">
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Zap size={22} style={{ color: '#6C63FF' }} />
                        SkillSwap
                    </span>
                </Link>

                <ul className="navbar-links">
                    {links.map(({ to, label }) => (
                        <li key={to}>
                            <Link to={to} className={isActive(to) ? 'active' : ''}>
                                {label}
                            </Link>
                        </li>
                    ))}
                </ul>



                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    style={{
                        display: 'none',
                        background: 'none', border: 'none', color: 'var(--text-primary)',
                        cursor: 'pointer', padding: '4px'
                    }}
                    className="mobile-menu-btn"
                >
                    {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </nav>
    );
}
