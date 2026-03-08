import { Link } from 'react-router-dom';
import { Zap, Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <Link to="/" className="navbar-logo" style={{ textDecoration: 'none' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.4rem' }}>
                                <Zap size={20} style={{ color: '#6C63FF' }} />
                                SkillSwap
                            </span>
                        </Link>
                        <p>
                            The premier platform to trade your expertise. Teach what you know,
                            learn what you love — no money required.
                        </p>
                        <div style={{ display: 'flex', gap: '14px', marginTop: '20px' }}>
                            {[Github, Twitter, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" style={{
                                    color: 'var(--text-muted)', transition: 'var(--transition)',
                                    display: 'flex', alignItems: 'center'
                                }}
                                    onMouseEnter={e => e.currentTarget.style.color = 'var(--brand-primary)'}
                                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4>Platform</h4>
                        <ul>
                            <li><Link to="/browse">Browse Skills</Link></li>
                            <li><Link to="/how-it-works">How It Works</Link></li>
                            <li><Link to="/register">Get Started</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Resources</h4>
                        <ul>
                            <li><a href="#">Blog</a></li>
                            <li><a href="#">Community</a></li>
                            <li><a href="#">Help Center</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Company</h4>
                        <ul>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2026 SkillSwap. All rights reserved.</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        Built with ❤️ using the MERN stack
                    </p>
                </div>
            </div>
        </footer>
    );
}
