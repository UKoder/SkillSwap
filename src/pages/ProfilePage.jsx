import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Repeat, Edit3, Plus, CheckCircle, Clock, Award, MessageCircle, Settings, BookOpen } from 'lucide-react';

const MY_SKILLS = [
    { name: 'Full-Stack Web Development', tags: ['React', 'Node.js', 'MongoDB'], swaps: 12, rating: 4.9, color: '#6C63FF' },
    { name: 'TypeScript & Advanced JS', tags: ['TypeScript', 'ES6+', 'APIs'], swaps: 7, rating: 4.8, color: '#43BAD0' },
];

const LEARNING = [
    { name: 'UI/UX Design', from: 'Priya S.', status: 'Active', sessions: 3, color: '#FF6B9D' },
    { name: 'Digital Photography', from: 'James W.', status: 'Completed', sessions: 5, color: '#FF8C42' },
];

const PENDING = [
    { skill: 'Guitar Lessons', from: 'Marcus L.', message: 'I\'d love to swap guitar lessons for your web dev skills!', time: '2 hours ago', color: '#43BAD0' },
    { skill: 'Personal Finance', from: 'Anika P.', message: 'Your React skills look amazing. Want to swap for finance coaching?', time: '1 day ago', color: '#7FD858' },
];

const ACTIVITY = [
    { icon: CheckCircle, text: 'Completed a swap with Priya for UI/UX Design (5 sessions)', time: '3 days ago', color: '#43BAD0' },
    { icon: Star, text: 'Received a 5-star review from Sofia O.', time: '1 week ago', color: '#FFD700' },
    { icon: Repeat, text: 'Started a new skill swap with Marcus L. for Guitar', time: '1 week ago', color: '#6C63FF' },
    { icon: Award, text: 'Earned "Top Swapper" badge for completing 10+ swaps', time: '2 weeks ago', color: '#FF6B9D' },
];

function StarRating({ rating }) {
    return (
        <div style={{ display: 'flex', gap: '2px' }}>
            {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} size={12} fill={i <= Math.round(rating) ? '#FFD700' : 'none'} color={i <= Math.round(rating) ? '#FFD700' : '#4a4a6a'} />
            ))}
        </div>
    );
}

export default function ProfilePage() {
    const [activeTab, setActiveTab] = useState('skills');
    const [isLearner, setIsLearner] = useState(false);
    const tabs = [
        { key: 'skills', label: 'My Skills' },
        { key: 'swaps', label: 'Active Swaps' },
        { key: 'requests', label: 'Swap Requests', badge: PENDING.length },
        { key: 'activity', label: 'Activity' },
    ];

    return (
        <div className="page-wrapper">
            {/* Profile Hero */}
            <div style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border)', padding: '48px 0 32px' }}>
                <div className="container">
                    <div style={{ display: 'flex', gap: '28px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                        {/* Avatar */}
                        <div style={{ position: 'relative' }}>
                            <div className="avatar-gradient" style={{ width: 90, height: 90, fontSize: '2rem' }}>AC</div>
                            <div style={{ position: 'absolute', bottom: 4, right: 4, width: 16, height: 16, background: '#22C55E', borderRadius: '50%', border: '2px solid var(--bg-surface)' }} />
                        </div>

                        {/* Info */}
                        <div style={{ flex: 1, minWidth: '220px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '4px' }}>
                                <h1 style={{ fontSize: '1.7rem' }}>Alex Chen</h1>
                                <span style={{ background: 'rgba(255,215,0,0.12)', color: '#FFD700', border: '1px solid rgba(255,215,0,0.3)', borderRadius: '999px', padding: '3px 12px', fontSize: '0.75rem', fontWeight: 700 }}>
                                    ⭐ Top Swapper
                                </span>
                                <button
                                    onClick={() => setIsLearner(!isLearner)}
                                    style={{
                                        background: isLearner ? 'rgba(67, 186, 208, 0.12)' : 'transparent',
                                        color: isLearner ? '#43BAD0' : 'var(--text-muted)',
                                        border: `1px solid ${isLearner ? 'rgba(67, 186, 208, 0.3)' : 'var(--border)'}`,
                                        borderRadius: '999px',
                                        padding: '3px 12px',
                                        fontSize: '0.75rem',
                                        fontWeight: '600',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        transition: 'all 0.2s',
                                        marginLeft: '4px'
                                    }}
                                >
                                    <BookOpen size={12} /> {isLearner ? 'Dedicated Learner' : 'I just want to learn'}
                                </button>
                            </div>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '12px', fontSize: '0.92rem' }}>
                                Senior Full-Stack Engineer · Bangalore, India
                            </p>
                            <p style={{ color: 'var(--text-secondary)', maxWidth: '520px', fontSize: '0.9rem', lineHeight: '1.7' }}>
                                Passionate about building scalable web apps and teaching others. Love continuous learning and believe skills should be shared freely.
                            </p>
                            <div style={{ display: 'flex', gap: '24px', marginTop: '16px', flexWrap: 'wrap' }}>
                                {[
                                    ['12', 'Swaps Done'],
                                    ['4.9★', 'Rating'],
                                    ['240+', 'Hours Taught'],
                                    ['Member since', '2024'],
                                ].map(([val, label]) => (
                                    <div key={label} style={{ textAlign: 'center' }}>
                                        <div style={{ fontWeight: 800, fontSize: '1.1rem', fontFamily: 'Outfit, sans-serif', color: 'var(--brand-primary)' }}>{val}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Actions */}
                        <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
                            <Link to="/settings" className="btn btn-ghost btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}>
                                <Edit3 size={14} /> Edit Profile
                            </Link>
                            <Link to="/settings" className="btn btn-ghost btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}>
                                <Settings size={14} /> Settings
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tab Bar */}
            <div style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border)', position: 'sticky', top: '70px', zIndex: 50 }}>
                <div className="container">
                    <div style={{ display: 'flex', gap: '0', overflowX: 'auto' }}>
                        {tabs.map(tab => (
                            <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{
                                padding: '14px 20px', background: 'none', border: 'none', cursor: 'pointer',
                                color: activeTab === tab.key ? 'var(--brand-primary)' : 'var(--text-muted)',
                                borderBottom: activeTab === tab.key ? '2px solid var(--brand-primary)' : '2px solid transparent',
                                fontWeight: activeTab === tab.key ? 600 : 500,
                                fontSize: '0.9rem', whiteSpace: 'nowrap', transition: 'var(--transition)',
                                display: 'flex', alignItems: 'center', gap: '8px',
                            }}>
                                {tab.label}
                                {tab.badge && (
                                    <span style={{ background: 'var(--brand-accent)', color: 'white', borderRadius: '999px', padding: '1px 7px', fontSize: '0.72rem', fontWeight: 700 }}>
                                        {tab.badge}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="container" style={{ padding: '36px 24px', maxWidth: '900px' }}>

                {/* MY SKILLS */}
                {activeTab === 'skills' && (
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h2 style={{ fontSize: '1.2rem' }}>Skills I Teach</h2>
                            <Link to="/add-skill" className="btn btn-primary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}>
                                <Plus size={14} /> Add Skill
                            </Link>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {MY_SKILLS.map(s => (
                                <div key={s.name} className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
                                    <div className="avatar-gradient" style={{ width: 48, height: 48, fontSize: '0.9rem', background: `linear-gradient(135deg, ${s.color}, ${s.color}88)`, flexShrink: 0 }}>
                                        {s.name[0]}
                                    </div>
                                    <div style={{ flex: 1, minWidth: '160px' }}>
                                        <h3 style={{ marginBottom: '6px', fontSize: '1rem' }}>{s.name}</h3>
                                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                            {s.tags.map(t => (
                                                <span key={t} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '6px', padding: '2px 10px', fontSize: '0.74rem', color: 'var(--text-secondary)' }}>{t}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', gap: '28px', alignItems: 'center' }}>
                                        <div style={{ textAlign: 'center' }}>
                                            <div style={{ fontWeight: 700, color: 'var(--brand-primary)' }}>{s.swaps}</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Swaps</div>
                                        </div>
                                        <div style={{ textAlign: 'center' }}>
                                            <StarRating rating={s.rating} />
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>{s.rating}</div>
                                        </div>
                                    </div>
                                    <Link to="/add-skill" className="btn btn-ghost btn-sm" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <Edit3 size={13} />
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ACTIVE SWAPS */}
                {activeTab === 'swaps' && (
                    <div>
                        <h2 style={{ fontSize: '1.2rem', marginBottom: '24px' }}>Skills I'm Learning</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {LEARNING.map(l => (
                                <div key={l.name} className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
                                    <div className="avatar-gradient" style={{ width: 48, height: 48, fontSize: '0.9rem', background: `linear-gradient(135deg, ${l.color}, ${l.color}88)` }}>
                                        {l.from[0]}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <h3 style={{ fontSize: '1rem', marginBottom: '4px' }}>{l.name}</h3>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Learning from: {l.from} · {l.sessions} sessions completed</p>
                                    </div>
                                    <span style={{
                                        padding: '4px 14px', borderRadius: '999px', fontSize: '0.78rem', fontWeight: 600,
                                        background: l.status === 'Active' ? 'rgba(34,197,94,0.12)' : 'rgba(255,255,255,0.06)',
                                        color: l.status === 'Active' ? '#22C55E' : 'var(--text-muted)',
                                        border: `1px solid ${l.status === 'Active' ? 'rgba(34,197,94,0.3)' : 'var(--border)'}`,
                                    }}>{l.status}</span>
                                    <button className="btn btn-primary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <MessageCircle size={13} /> Message
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* SWAP REQUESTS */}
                {activeTab === 'requests' && (
                    <div>
                        <h2 style={{ fontSize: '1.2rem', marginBottom: '24px' }}>Pending Swap Requests</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {PENDING.map((r, i) => (
                                <div key={i} className="card">
                                    <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                                        <div className="avatar-gradient" style={{ width: 44, height: 44, fontSize: '0.85rem', background: `linear-gradient(135deg, ${r.color}, ${r.color}88)`, flexShrink: 0 }}>
                                            {r.from[0]}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                                                <h3 style={{ fontSize: '0.98rem' }}>{r.from} wants to swap for <span style={{ color: 'var(--brand-primary)' }}>{r.skill}</span></h3>
                                                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem', whiteSpace: 'nowrap', marginLeft: '12px' }}><Clock size={12} style={{ display: 'inline' }} /> {r.time}</span>
                                            </div>
                                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.87rem', lineHeight: '1.6', marginBottom: '16px' }}>"{r.message}"</p>
                                            <div style={{ display: 'flex', gap: '10px' }}>
                                                <Link to="/profile" className="btn btn-primary btn-sm">Accept</Link>
                                                <button className="btn btn-ghost btn-sm">Decline</button>
                                                <button className="btn btn-ghost btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                    <MessageCircle size={13} /> Reply
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ACTIVITY */}
                {activeTab === 'activity' && (
                    <div>
                        <h2 style={{ fontSize: '1.2rem', marginBottom: '24px' }}>Recent Activity</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {ACTIVITY.map((a, i) => (
                                <div key={i} className="card" style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                    <div style={{ width: 40, height: 40, borderRadius: '12px', background: `rgba(${a.color === '#43BAD0' ? '67,186,208' : a.color === '#FFD700' ? '255,215,0' : a.color === '#6C63FF' ? '108,99,255' : '255,107,157'}, 0.12)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <a.icon size={18} color={a.color} />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>{a.text}</p>
                                        <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{a.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
