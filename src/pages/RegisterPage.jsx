import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Eye, EyeOff, ArrowRight, CheckCircle, Github } from 'lucide-react';

const SKILL_OPTIONS = ['Web Development', 'Design', 'Music', 'Photography', 'Language Teaching', 'Data Science', 'Finance', 'Fitness & Yoga', 'Cooking', 'Video Editing'];
const TECH_SKILLS = new Set(['Web Development', 'Data Science']);

export default function RegisterPage() {
    const [step, setStep] = useState(1);
    const [showPass, setShowPass] = useState(false);
    const [form, setForm] = useState({ name: '', email: '', password: '', githubRepo: '' });
    const [selectedTeach, setSelectedTeach] = useState('');
    const [selectedLearn, setSelectedLearn] = useState('');

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    return (
        <div style={{
            minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'var(--bg-dark)', position: 'relative', overflow: 'hidden', padding: '20px',
        }}>
            <div className="orb orb-purple" style={{ width: 500, height: 500, top: -100, right: -200 }} />
            <div className="orb orb-pink" style={{ width: 350, height: 350, bottom: -100, left: -100 }} />

            <div style={{ width: '100%', maxWidth: '480px', position: 'relative', zIndex: 1 }}>
                {/* Logo */}
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
                        <Zap size={22} style={{ color: '#6C63FF' }} />
                        <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.6rem', fontWeight: '800' }} className="gradient-text">SkillSwap</span>
                    </Link>
                    <h1 style={{ fontSize: '1.75rem', marginTop: '24px', marginBottom: '8px' }}>Create your account</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>Join thousands of skill-sharers today</p>
                </div>

                {/* Step Tracker */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '28px' }}>
                    {[1, 2].map(s => (
                        <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{
                                width: 32, height: 32, borderRadius: '50%',
                                background: step >= s ? 'var(--brand-gradient)' : 'var(--bg-card)',
                                border: step >= s ? 'none' : '1.5px solid var(--border)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontWeight: 700, fontSize: '0.85rem', transition: 'all 0.3s',
                            }}>
                                {step > s ? <CheckCircle size={16} color="white" /> : s}
                            </div>
                            <span style={{ fontSize: '0.82rem', color: step >= s ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                                {s === 1 ? 'Your Info' : 'Your Skills'}
                            </span>
                            {s < 2 && <div style={{ width: 40, height: 1, background: step > s ? 'var(--brand-primary)' : 'var(--border)' }} />}
                        </div>
                    ))}
                </div>

                {/* Card */}
                <div className="glass-box" style={{ padding: '36px' }}>
                    {step === 1 && (
                        <>

                            <div className="input-group">
                                <label>Full Name</label>
                                <input name="name" type="text" className="input" placeholder="Alex Johnson" value={form.name} onChange={handleChange} />
                            </div>
                            <div className="input-group">
                                <label>Email Address</label>
                                <input name="email" type="email" className="input" placeholder="you@example.com" value={form.email} onChange={handleChange} />
                            </div>
                            <div className="input-group">
                                <label>Password</label>
                                <div style={{ position: 'relative' }}>
                                    <input name="password" type={showPass ? 'text' : 'password'} className="input" placeholder="At least 8 characters" value={form.password} onChange={handleChange} style={{ paddingRight: '44px' }} />
                                    <button onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex' }}>
                                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                            </div>
                            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }} onClick={() => setStep(2)}>
                                Continue <ArrowRight size={18} />
                            </button>
                        </>
                    )}

                    {step === 2 && (
                        <>
                            <div style={{ marginBottom: '24px' }}>
                                <label style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '12px', fontWeight: 500 }}>
                                    I can teach... (select one)
                                </label>
                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                    {SKILL_OPTIONS.slice(0, 6).map(skill => (
                                        <button key={skill} onClick={() => setSelectedTeach(skill)}
                                            style={{
                                                padding: '6px 14px', borderRadius: '999px', fontSize: '0.82rem', fontWeight: 500, cursor: 'pointer',
                                                border: selectedTeach === skill ? 'none' : '1.5px solid var(--border)',
                                                background: selectedTeach === skill ? 'var(--brand-gradient)' : 'transparent',
                                                color: selectedTeach === skill ? 'white' : 'var(--text-secondary)',
                                                transition: 'var(--transition)',
                                            }}
                                        >{skill}</button>
                                    ))}
                                </div>
                            </div>

                            <div className="divider" />

                            <div style={{ marginBottom: '24px' }}>
                                <label style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '12px', fontWeight: 500 }}>
                                    I want to learn... (select one)
                                </label>
                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                    {SKILL_OPTIONS.slice(4).map(skill => (
                                        <button key={skill} onClick={() => setSelectedLearn(skill)}
                                            style={{
                                                padding: '6px 14px', borderRadius: '999px', fontSize: '0.82rem', fontWeight: 500, cursor: 'pointer',
                                                border: selectedLearn === skill ? 'none' : '1.5px solid var(--border)',
                                                background: selectedLearn === skill ? 'linear-gradient(135deg, #43BAD0, #6C63FF)' : 'transparent',
                                                color: selectedLearn === skill ? 'white' : 'var(--text-secondary)',
                                                transition: 'var(--transition)',
                                            }}
                                        >{skill}</button>
                                    ))}
                                </div>
                            </div>

                            {/* GitHub repo — only for tech skills */}
                            {TECH_SKILLS.has(selectedTeach) && (
                                <div className="input-group" style={{ marginBottom: '8px' }}>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 500, marginBottom: '8px' }}>
                                        <Github size={15} style={{ color: '#6C63FF' }} />
                                        GitHub Repository <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: '0.8rem' }}>(optional)</span>
                                    </label>
                                    <input
                                        name="githubRepo"
                                        type="url"
                                        className="input"
                                        placeholder="https://github.com/yourusername/repo"
                                        value={form.githubRepo}
                                        onChange={handleChange}
                                    />
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', marginTop: '6px' }}>
                                        Sharing a relevant repo helps others see your work and builds trust.
                                    </p>
                                </div>
                            )}

                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setStep(1)}>Back</button>
                                <Link to="/profile" className="btn btn-primary" style={{ flex: 2, justifyContent: 'center' }}>
                                    Create Account 🎉
                                </Link>
                            </div>
                        </>
                    )}

                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '20px' }}>
                        Already have an account?{' '}
                        <Link to="/login" style={{ color: 'var(--brand-primary)', fontWeight: 600, textDecoration: 'none' }}>Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
