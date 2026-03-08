import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function LoginPage() {
    const [showPass, setShowPass] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [form, setForm] = useState({ email: '', password: '' });

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    return (
        <div style={{
            minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'var(--bg-dark)', position: 'relative', overflow: 'hidden', padding: '20px',
        }}>
            {/* Orbs */}
            <div className="orb orb-purple" style={{ width: 500, height: 500, top: -150, left: -150 }} />
            <div className="orb orb-teal" style={{ width: 350, height: 350, bottom: -100, right: -100 }} />

            <div style={{ width: '100%', maxWidth: '440px', position: 'relative', zIndex: 1 }}>
                {/* Logo */}
                <div style={{ textAlign: 'center', marginBottom: '36px' }}>
                    <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
                        <Zap size={22} style={{ color: '#6C63FF' }} />
                        <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.6rem', fontWeight: '800' }} className="gradient-text">SkillSwap</span>
                    </Link>
                    <h1 style={{ fontSize: '1.75rem', marginTop: '24px', marginBottom: '8px' }}>Welcome back</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Sign in to continue swapping skills</p>
                </div>

                {/* Card */}
                <div className="glass-box" style={{ padding: '36px' }}>

                    {/* Form */}
                    <div className="input-group">
                        <label htmlFor="email">Email Address</label>
                        <input id="email" name="email" type="email" className="input" placeholder="you@example.com" value={form.email} onChange={handleChange} />
                    </div>

                    <div className="input-group">
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <label htmlFor="password">Password</label>
                            <Link to="#" style={{ color: 'var(--brand-primary)', fontSize: '0.82rem', textDecoration: 'none', fontWeight: 500 }}>Forgot password?</Link>
                        </div>
                        <div style={{ position: 'relative' }}>
                            <input id="password" name="password" type={showPass ? 'text' : 'password'} className="input" placeholder="••••••••" value={form.password} onChange={handleChange} style={{ paddingRight: '44px' }} />
                            <button onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
                                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </div>

                    {/* Remember Me */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '14px' }}>
                        <div
                            onClick={() => setRememberMe(!rememberMe)}
                            style={{
                                width: '18px', height: '18px', borderRadius: '5px', cursor: 'pointer', flexShrink: 0,
                                border: rememberMe ? '2px solid #6C63FF' : '2px solid rgba(255,255,255,0.2)',
                                background: rememberMe ? 'linear-gradient(135deg,#6C63FF,#4ecdc4)' : 'transparent',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                transition: 'all 0.2s ease',
                            }}
                        >
                            {rememberMe && (
                                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            )}
                        </div>
                        <span
                            onClick={() => setRememberMe(!rememberMe)}
                            style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', cursor: 'pointer', userSelect: 'none' }}
                        >
                            Remember me
                        </span>
                    </div>

                    <Link to="/profile" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '16px', fontSize: '1rem' }}>
                        Sign In <ArrowRight size={18} />
                    </Link>

                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: '20px' }}>
                        Don't have an account?{' '}
                        <Link to="/register" style={{ color: 'var(--brand-primary)', fontWeight: 600, textDecoration: 'none' }}>Sign up for free</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
