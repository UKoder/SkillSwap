import { Link } from 'react-router-dom';
import { Users, Globe, Repeat, Star, Shield, MessageSquare, ArrowRight, Clock, Zap, Check } from 'lucide-react';

const STEPS = [
    {
        step: '01', icon: Users, color: '#6C63FF',
        title: 'Create Your Profile',
        description: 'Sign up in under 2 minutes. Add your bio, list the skills you can teach, and specify what you\'d love to learn in return.',
        tips: ['Add a profile photo to get 3x more swap requests', 'Be specific — "Advanced React Hooks" beats just "JavaScript"', 'List your availability so matches know when you\'re free'],
    },
    {
        step: '02', icon: Globe, color: '#43BAD0',
        title: 'Discover & Search',
        description: 'Browse our curated marketplace of skills. Filter by category, skill level, availability, and rating to find your ideal swap partner.',
        tips: ['Use the search bar to find very specific skills', 'Filter by "Flexible" availability if your schedule varies', 'Save profiles you like to come back to them later'],
    },
    {
        step: '03', icon: Repeat, color: '#FF6B9D',
        title: 'Send a Swap Request',
        description: 'Found a great match? Send them a personalized swap request explaining what you\'ll teach and how you\'d like to structure the exchange.',
        tips: ['Personalize your request — mention why their skill appeals to you', 'Propose a fair exchange (e.g., 1 hour for 1 hour)', 'Suggest a format: video call, in-person, or recorded lessons'],
    },
    {
        step: '04', icon: Star, color: '#FFD700',
        title: 'Learn & Grow Together',
        description: 'Once accepted, connect on your preferred platform. After sessions, rate your experience to build your SkillSwap reputation.',
        tips: ['Use Zoom, Google Meet, or Discord for online sessions', 'Take notes and recap key learnings after each session', 'Leave honest, detailed reviews to help the community'],
    },
];

const FAQS = [
    { q: 'Is SkillSwap completely free?', a: 'Yes! SkillSwap is 100% free. We believe knowledge should be shared without financial barriers. There are no hidden fees — just pure skill exchange.' },
    { q: 'What if I can\'t find a perfect 1:1 match?', a: "Don't worry. Not every swap has to be perfectly symmetrical. Our community allows you to offer your skills to multiple people and learn from different partners." },
    { q: 'How long are typical swap sessions?', a: 'Most swappers agree on 1-hour sessions, but it\'s totally up to you. You can arrange intensive weekend sessions or shorter, more frequent meetups.' },
    { q: 'What if a swap partner doesn\'t show up?', a: 'We have a reporting system and reputation-based rating. Partners with multiple no-shows get flagged. Your time is valuable, and we protect it.' },
    { q: 'Can I list multiple skills?', a: 'Absolutely! You can list as many skills as you want to teach. The more skills you offer, the better your chances of finding great matches.' },
];

function FAQItem({ q, a }) {
    return (
        <details style={{ borderBottom: '1px solid var(--border)', paddingBottom: '16px', marginBottom: '16px' }}>
            <summary style={{ cursor: 'pointer', fontWeight: 600, fontSize: '0.98rem', color: 'var(--text-primary)', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', padding: '4px 0' }}>
                {q} <span style={{ color: 'var(--brand-primary)', flexShrink: 0 }}>+</span>
            </summary>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.8', marginTop: '10px' }}>{a}</p>
        </details>
    );
}

export default function HowItWorksPage() {
    return (
        <div className="page-wrapper">
            {/* Header */}
            <section style={{ background: 'var(--bg-surface)', padding: '72px 0 56px', borderBottom: '1px solid var(--border)', position: 'relative', overflow: 'hidden' }}>
                <div className="orb orb-purple" style={{ width: 400, height: 400, top: -100, right: -100 }} />
                <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.3)', borderRadius: '999px', padding: '6px 18px', marginBottom: '20px' }}>
                        <Zap size={14} color="#6C63FF" />
                        <span style={{ fontSize: '0.82rem', color: '#6C63FF', fontWeight: '600' }}>Simple by design</span>
                    </div>
                    <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', marginBottom: '16px' }}>
                        How <span className="gradient-text">SkillSwap</span> Works
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto', lineHeight: '1.8' }}>
                        We've designed SkillSwap to be as intuitive as possible. From sign-up to your first session in four easy steps.
                    </p>
                </div>
            </section>

            {/* Steps */}
            <section className="section">
                <div className="container">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '48px', maxWidth: '750px', margin: '0 auto' }}>
                        {STEPS.map(({ step, icon: Icon, color, title, description, tips }, i) => (
                            <div key={step} style={{ display: 'flex', gap: '28px', alignItems: 'flex-start' }}>
                                {/* Step number & connector */}
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                                    <div style={{
                                        width: 64, height: 64, borderRadius: '20px',
                                        background: `rgba(${color === '#6C63FF' ? '108,99,255' : color === '#43BAD0' ? '67,186,208' : color === '#FF6B9D' ? '255,107,157' : '255,215,0'}, 0.12)`,
                                        border: `1.5px solid ${color}40`,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    }}>
                                        <Icon size={26} color={color} />
                                    </div>
                                    {i < STEPS.length - 1 && (
                                        <div style={{ width: 1, flex: 1, minHeight: '40px', background: `linear-gradient(to bottom, ${color}60, transparent)`, margin: '12px 0' }} />
                                    )}
                                </div>

                                {/* Content */}
                                <div style={{ flex: 1, paddingTop: '8px' }}>
                                    <div style={{ color: color, fontSize: '0.78rem', fontWeight: '700', letterSpacing: '0.12em', marginBottom: '6px' }}>STEP {step}</div>
                                    <h2 style={{ fontSize: '1.4rem', marginBottom: '12px' }}>{title}</h2>
                                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.75', marginBottom: '16px' }}>{description}</p>
                                    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px 20px' }}>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '10px', letterSpacing: '0.05em' }}>💡 PRO TIPS</div>
                                        {tips.map((t, j) => (
                                            <div key={j} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', marginBottom: '8px' }}>
                                                <Check size={14} color={color} style={{ flexShrink: 0, marginTop: '2px' }} />
                                                <span style={{ color: 'var(--text-secondary)', fontSize: '0.87rem', lineHeight: '1.6' }}>{t}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust / Principles */}
            <section className="section" style={{ background: 'var(--bg-surface)' }}>
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Our <span className="gradient-text">Principles</span></h2>
                        <p className="section-subtitle">SkillSwap is built on trust, fairness, and mutual growth.</p>
                    </div>
                    <div className="grid-3">
                        {[
                            { icon: Shield, color: '#6C63FF', title: 'Verified Profiles', desc: 'Every member goes through profile verification. Reviews are real and unedited to maintain community trust.' },
                            { icon: Clock, color: '#43BAD0', title: 'Flexible Scheduling', desc: 'No rigid timetables. Schedule sessions that work for both parties, whether it\'s early mornings or late nights.' },
                            { icon: MessageSquare, color: '#FF6B9D', title: 'Open Communication', desc: 'Chat directly with potential swap partners before committing. Get to know them and align on expectations.' },
                        ].map(({ icon: Icon, color, title, desc }) => (
                            <div key={title} className="card" style={{ textAlign: 'center', padding: '32px 24px' }}>
                                <div style={{ width: 60, height: 60, borderRadius: '16px', background: `rgba(${color === '#6C63FF' ? '108,99,255' : color === '#43BAD0' ? '67,186,208' : '255,107,157'}, 0.12)`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                                    <Icon size={26} color={color} />
                                </div>
                                <h3 style={{ marginBottom: '10px' }}>{title}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.7' }}>{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="section">
                <div className="container" style={{ maxWidth: '700px' }}>
                    <div className="section-header">
                        <h2 className="section-title">Frequently <span className="gradient-text">Asked</span></h2>
                        <p className="section-subtitle">Got questions? We've got answers.</p>
                    </div>
                    {FAQS.map(({ q, a }) => <FAQItem key={q} q={q} a={a} />)}
                </div>
            </section>

            {/* CTA */}
            <section className="section" style={{ background: 'var(--bg-surface)' }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '600px' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', marginBottom: '16px' }}>
                        Ready to <span className="gradient-text">Start Swapping?</span>
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', lineHeight: '1.8' }}>
                        Join a thriving community of learners and teachers today. It's free, and always will be.
                    </p>
                    <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/register" className="btn btn-primary btn-lg">
                            Get Started Free <ArrowRight size={18} />
                        </Link>
                        <Link to="/browse" className="btn btn-secondary btn-lg">
                            Browse Skills
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
