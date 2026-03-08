import { Link } from 'react-router-dom';
import { useState } from 'react';
import {
    ArrowRight, Star, Users, Repeat, Zap, Code2, Music, Palette,
    Camera, BookOpen, Dumbbell, TrendingUp, ChevronRight, Shield, Globe, Clock
} from 'lucide-react';

const FEATURED_SKILLS = [
    {
        id: 1,
        name: 'Full-Stack Web Development',
        instructor: 'Alex Chen',
        initials: 'AC',
        rating: 4.9,
        reviews: 34,
        wants: 'Graphic Design',
        tags: ['React', 'Node.js', 'MongoDB'],
        category: 'Tech',
        color: '#6C63FF',
    },
    {
        id: 2,
        name: 'UI/UX Design Fundamentals',
        instructor: 'Priya Sharma',
        initials: 'PS',
        rating: 4.8,
        reviews: 21,
        wants: 'Video Editing',
        tags: ['Figma', 'Prototyping', 'Research'],
        category: 'Design',
        color: '#FF6B9D',
    },
    {
        id: 3,
        name: 'Guitar — From Zero to Hero',
        instructor: 'Marcus Lee',
        initials: 'ML',
        rating: 5.0,
        reviews: 17,
        wants: 'Photography',
        tags: ['Acoustic', 'Music Theory', 'Chords'],
        category: 'Music',
        color: '#43BAD0',
    },
    {
        id: 4,
        name: 'Python & Machine Learning',
        instructor: 'Sofia Ortiz',
        initials: 'SO',
        rating: 4.7,
        reviews: 28,
        wants: 'Data Visualization',
        tags: ['Python', 'TensorFlow', 'Pandas'],
        category: 'Tech',
        color: '#FFD700',
    },
    {
        id: 5,
        name: 'Digital Photography',
        instructor: 'James Wilson',
        initials: 'JW',
        rating: 4.9,
        reviews: 12,
        wants: 'Drawing & Illustration',
        tags: ['Lightroom', 'Composition', 'Editing'],
        category: 'Photography',
        color: '#FF8C42',
    },
    {
        id: 6,
        name: 'Personal Finance & Investing',
        instructor: 'Anika Patel',
        initials: 'AP',
        rating: 4.8,
        reviews: 40,
        wants: 'Yoga & Meditation',
        tags: ['Stocks', 'Budgeting', 'Crypto'],
        category: 'Finance',
        color: '#7FD858',
    },
];

const CATEGORIES = [
    { icon: Code2, label: 'Technology', count: 234 },
    { icon: Palette, label: 'Design', count: 187 },
    { icon: Music, label: 'Music', count: 143 },
    { icon: Camera, label: 'Photography', count: 98 },
    { icon: BookOpen, label: 'Languages', count: 212 },
    { icon: Dumbbell, label: 'Fitness', count: 76 },
    { icon: TrendingUp, label: 'Finance', count: 119 },
    { icon: Globe, label: 'Cooking', count: 88 },
];

const HOW_IT_WORKS = [
    {
        step: '01',
        title: 'Create Your Profile',
        desc: 'List the skills you can teach and the skills you want to learn. Your profile is your marketplace identity.',
        icon: Users,
        color: '#6C63FF',
    },
    {
        step: '02',
        title: 'Find Your Match',
        desc: 'Browse our skill marketplace. Filter by category, rating, or availability to find your perfect swap partner.',
        icon: Globe,
        color: '#43BAD0',
    },
    {
        step: '03',
        title: 'Propose a Swap',
        desc: 'Send a swap request specifying what you\'ll teach and what you\'d like to learn. Agree on schedule and format.',
        icon: Repeat,
        color: '#FF6B9D',
    },
    {
        step: '04',
        title: 'Start Learning',
        desc: 'Connect, collaborate, and grow together. Rate your experience and build your SkillSwap reputation.',
        icon: Star,
        color: '#FFD700',
    },
];

const STATS = [
    { value: '12,500+', label: 'Active Members' },
    { value: '4,200+', label: 'Skills Listed' },
    { value: '8,900+', label: 'Successful Swaps' },
    { value: '4.8★', label: 'Average Rating' },
];

function StarRating({ rating }) {
    return (
        <div className="stars" style={{ fontSize: '13px', display: 'flex', gap: '2px' }}>
            {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} size={13} fill={i <= Math.round(rating) ? '#FFD700' : 'none'} color={i <= Math.round(rating) ? '#FFD700' : '#4a4a6a'} />
            ))}
        </div>
    );
}

function SkillCard({ skill }) {
    return (
        <Link to={`/skill/${skill.id}`} style={{ textDecoration: 'none' }}>
            <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <span className="badge badge-primary">{skill.category}</span>
                    <div className="avatar-gradient" style={{
                        width: 40, height: 40, fontSize: '0.85rem',
                        background: `linear-gradient(135deg, ${skill.color}, ${skill.color}88)`
                    }}>
                        {skill.initials}
                    </div>
                </div>

                {/* Title */}
                <div>
                    <h3 style={{ fontSize: '1.05rem', marginBottom: '4px', color: 'var(--text-primary)' }}>
                        {skill.name}
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>by {skill.instructor}</p>
                </div>

                {/* Tags */}
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {skill.tags.map(tag => (
                        <span key={tag} style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid var(--border)',
                            borderRadius: '6px',
                            padding: '2px 10px',
                            fontSize: '0.75rem',
                            color: 'var(--text-secondary)',
                        }}>{tag}</span>
                    ))}
                </div>

                {/* Wants */}
                <div style={{
                    background: 'rgba(67, 186, 208, 0.06)',
                    border: '1px solid rgba(67, 186, 208, 0.2)',
                    borderRadius: '10px',
                    padding: '10px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                }}>
                    <Repeat size={14} color="#43BAD0" />
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        Wants to learn: <strong style={{ color: '#43BAD0' }}>{skill.wants}</strong>
                    </span>
                </div>

                {/* Footer */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <StarRating rating={skill.rating} />
                        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{skill.rating} ({skill.reviews})</span>
                    </div>
                    <span style={{
                        background: 'rgba(108, 99, 255, 0.12)',
                        color: 'var(--brand-primary)',
                        padding: '4px 12px',
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        fontWeight: '600',
                    }}>View Details</span>
                </div>
            </div>
        </Link>
    );
}

export default function LandingPage() {
    const [showAuthChoice, setShowAuthChoice] = useState(false);

    return (
        <div>
            {/* ===== HERO ===== */}
            <section style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                overflow: 'hidden',
                paddingTop: '80px',
            }}>
                {/* Orbs */}
                <div className="orb orb-purple" style={{ width: 600, height: 600, top: -100, left: -200 }} />
                <div className="orb orb-teal" style={{ width: 400, height: 400, bottom: -100, right: -100, animationDelay: '2s' }} />
                <div className="orb orb-pink" style={{ width: 300, height: 300, top: '40%', right: '20%', animationDelay: '4s' }} />

                <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                    <div className="animate-fade-up" style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px',
                        background: 'rgba(108, 99, 255, 0.1)',
                        border: '1px solid rgba(108, 99, 255, 0.3)',
                        borderRadius: '999px', padding: '6px 18px',
                        marginBottom: '28px',
                    }}>
                        <Zap size={14} color="#6C63FF" />
                        <span style={{ fontSize: '0.82rem', color: '#6C63FF', fontWeight: '600' }}>
                            The Future of Skill Sharing is Here
                        </span>
                    </div>

                    <h1 className="animate-fade-up-delay-1" style={{ fontSize: 'clamp(2.6rem, 7vw, 5rem)', marginBottom: '24px' }}>
                        Trade Skills,<br />
                        <span className="gradient-text">Grow Together</span>
                    </h1>

                    <p className="animate-fade-up-delay-2" style={{
                        color: 'var(--text-secondary)',
                        fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                        maxWidth: '600px',
                        margin: '0 auto 40px',
                        lineHeight: '1.8',
                    }}>
                        SkillSwap connects people who want to teach what they know and learn what they love.
                        No money. Just knowledge, shared freely.
                    </p>

                    {!showAuthChoice ? (
                        <div className="animate-fade-up-delay-3" style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <button onClick={() => setShowAuthChoice(true)} className="btn btn-primary btn-lg" style={{ border: 'none', cursor: 'pointer' }}>
                                Start Learning <ArrowRight size={18} />
                            </button>
                            <Link to="/browse" className="btn btn-secondary btn-lg">
                                Browse Skills
                            </Link>
                        </div>
                    ) : (
                        <div className="animate-fade-up" style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link to="/login" className="btn btn-primary btn-lg">
                                Log In <ArrowRight size={18} />
                            </Link>
                            <Link to="/register" className="btn btn-secondary btn-lg">
                                Create Account
                            </Link>
                        </div>
                    )}

                    {/* Stats */}
                    <div className="animate-fade-up-delay-4" style={{
                        display: 'flex', gap: '48px', justifyContent: 'center', flexWrap: 'wrap',
                        marginTop: '72px',
                    }}>
                        {STATS.map(s => (
                            <div key={s.label} style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: '800', fontFamily: 'Outfit, sans-serif' }}
                                    className="gradient-text">{s.value}</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: '4px' }}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CATEGORIES ===== */}
            <section className="section" style={{ background: 'var(--bg-surface)' }}>
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Explore by <span className="gradient-text">Category</span></h2>
                        <p className="section-subtitle">From coding to cooking, there's a skill for everyone on SkillSwap.</p>
                    </div>
                    <div className="grid-4">
                        {CATEGORIES.map(({ icon: Icon, label, count }) => (
                            <Link to={`/browse?category=${label}`} key={label} style={{ textDecoration: 'none' }}>
                                <div className="card" style={{ textAlign: 'center', padding: '28px 20px', cursor: 'pointer' }}>
                                    <div style={{
                                        width: 56, height: 56, borderRadius: '16px',
                                        background: 'var(--brand-gradient)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        margin: '0 auto 16px',
                                        boxShadow: '0 4px 20px rgba(108,99,255,0.3)',
                                    }}>
                                        <Icon size={24} color="white" />
                                    </div>
                                    <h4 style={{ fontSize: '1rem', marginBottom: '4px' }}>{label}</h4>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.83rem' }}>{count} skills</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== FEATURED SKILLS ===== */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Featured <span className="gradient-text">Skill Listings</span></h2>
                        <p className="section-subtitle">Discover what amazing people have to offer and what they'd love to learn.</p>
                    </div>
                    <div className="grid-3">
                        {FEATURED_SKILLS.map(skill => <SkillCard key={skill.id} skill={skill} />)}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '48px' }}>
                        <Link to="/browse" className="btn btn-primary btn-lg">
                            View All Skills <ChevronRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ===== HOW IT WORKS ===== */}
            <section className="section" style={{ background: 'var(--bg-surface)' }}>
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">How <span className="gradient-text">It Works</span></h2>
                        <p className="section-subtitle">Four simple steps to start your skill-sharing journey.</p>
                    </div>
                    <div className="grid-4">
                        {HOW_IT_WORKS.map(({ step, title, desc, icon: Icon, color }) => (
                            <div key={step} style={{ textAlign: 'center' }}>
                                <div style={{
                                    width: 70, height: 70, borderRadius: '20px',
                                    background: `rgba(${color === '#6C63FF' ? '108,99,255' : color === '#43BAD0' ? '67,186,208' : color === '#FF6B9D' ? '255,107,157' : '255,215,0'}, 0.12)`,
                                    border: `1.5px solid ${color}44`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    margin: '0 auto 20px',
                                }}>
                                    <Icon size={28} color={color} />
                                </div>
                                <div style={{ color: color, fontSize: '0.78rem', fontWeight: '700', letterSpacing: '0.1em', marginBottom: '8px' }}>
                                    STEP {step}
                                </div>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '10px' }}>{title}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.7' }}>{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== TRUST SECTION ===== */}
            <section className="section">
                <div className="container">
                    <div style={{
                        background: 'var(--brand-gradient)',
                        borderRadius: 'var(--radius-xl)',
                        padding: 'clamp(40px, 6vw, 72px)',
                        textAlign: 'center',
                        position: 'relative',
                        overflow: 'hidden',
                    }}>
                        <div style={{
                            position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.25)',
                            borderRadius: 'var(--radius-xl)',
                        }} />
                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginBottom: '36px', flexWrap: 'wrap' }}>
                                {[
                                    { icon: Shield, label: 'Verified Profiles' },
                                    { icon: Star, label: 'Review System' },
                                    { icon: Clock, label: 'Flexible Schedules' },
                                ].map(({ icon: Icon, label }) => (
                                    <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <Icon size={20} color="white" />
                                        <span style={{ color: 'white', fontWeight: '600', fontSize: '0.95rem' }}>{label}</span>
                                    </div>
                                ))}
                            </div>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: 'white', marginBottom: '16px', fontFamily: 'Outfit, sans-serif' }}>
                                Ready to share your skills?
                            </h2>
                            <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '32px', fontSize: '1.05rem' }}>
                                Join thousands of people already learning and teaching on SkillSwap.
                            </p>
                            <Link to="/register" className="btn" style={{
                                background: 'white', color: '#6C63FF',
                                fontWeight: '700', fontSize: '1rem',
                                padding: '14px 36px',
                                boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
                            }}>
                                Join for Free <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
