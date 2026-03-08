import { useParams, Link } from 'react-router-dom';
import { Star, Repeat, Clock, BookOpen, MessageCircle, ArrowLeft, CheckCircle, Globe, Award, PlayCircle } from 'lucide-react';

const ALL_SKILLS = [
    { id: 1, name: 'Full-Stack Web Development', instructor: 'Alex Chen', initials: 'AC', rating: 4.9, reviews: 34, wants: 'Graphic Design', tags: ['React', 'Node.js', 'MongoDB'], category: 'Technology', color: '#6C63FF', available: 'Weekends', level: 'Intermediate', instructorBio: 'Senior software engineer with 7 years experience, passionate about building scalable web applications and sharing knowledge.', whatYouLearn: ['Build full-stack React + Node.js apps', 'Design RESTful APIs with Express', 'Manage databases with MongoDB', 'Deploy to cloud platforms (AWS/Vercel)'] },
    { id: 2, name: 'UI/UX Design Fundamentals', instructor: 'Priya Sharma', initials: 'PS', rating: 4.8, reviews: 21, wants: 'Video Editing', tags: ['Figma', 'Prototyping', 'Research'], category: 'Design', color: '#FF6B9D', available: 'Evenings', level: 'Beginner', instructorBio: 'Product designer at a major tech company. Loves crafting user-centric experiences and teaching design thinking.', whatYouLearn: ['Design principles and color theory', 'Wireframing and prototyping in Figma', 'User research methods', 'Building a design portfolio'] },
    { id: 3, name: 'Guitar — From Zero to Hero', instructor: 'Marcus Lee', initials: 'ML', rating: 5.0, reviews: 17, wants: 'Photography', tags: ['Acoustic', 'Music Theory', 'Chords'], category: 'Music', color: '#43BAD0', available: 'Flexible', level: 'Beginner', instructorBio: 'Professional guitarist with 15 years of teaching experience. Has performed on stages across 3 continents.', whatYouLearn: ['Basic chords and strumming patterns', 'Music theory fundamentals', 'Playing full songs from day one', 'Developing your musical ear'] },
    { id: 4, name: 'Python & Machine Learning', instructor: 'Sofia Ortiz', initials: 'SO', rating: 4.7, reviews: 28, wants: 'Data Visualization', tags: ['Python', 'TensorFlow', 'Pandas'], category: 'Technology', color: '#FFD700', available: 'Weekdays', level: 'Advanced', instructorBio: 'ML Engineer with publications in NeurIPS. Passionate about making AI accessible and practical.', whatYouLearn: ['Python for data science', 'Building ML models with TensorFlow', 'Data analysis with Pandas', 'Deploying ML models'] },
    { id: 5, name: 'Digital Photography', instructor: 'James Wilson', initials: 'JW', rating: 4.9, reviews: 12, wants: 'Illustration', tags: ['Lightroom', 'Composition', 'Editing'], category: 'Photography', color: '#FF8C42', available: 'Weekends', level: 'Intermediate', instructorBio: 'Award-winning photographer featured in National Geographic. Specializes in portrait and landscape photography.', whatYouLearn: ['Camera settings and manual mode', 'Composition techniques', 'Professional Lightroom workflow', 'Building a photography portfolio'] },
    { id: 6, name: 'Personal Finance & Investing', instructor: 'Anika Patel', initials: 'AP', rating: 4.8, reviews: 40, wants: 'Yoga & Meditation', tags: ['Stocks', 'Budgeting', 'Crypto'], category: 'Finance', color: '#7FD858', available: 'Flexible', level: 'Beginner', instructorBio: 'CFA and financial advisor who retired at 35. Now teaches others to take control of their financial future.', whatYouLearn: ['Creating a smart budget', 'Stock market basics and ETFs', 'Crypto fundamentals and DeFi', 'Building passive income streams'] },
];

const REVIEWS = [
    { name: 'Rahul K.', initials: 'RK', rating: 5, comment: 'Absolutely amazing teacher! Clear explanations, very patient, and extremely knowledgeable. Best skill swap I\'ve done.', date: '2 weeks ago', color: '#6C63FF' },
    { name: 'Emma T.', initials: 'ET', rating: 5, comment: 'Would highly recommend. The sessions were structured perfectly and I learned way more than expected.', date: '1 month ago', color: '#FF6B9D' },
    { name: 'David L.', initials: 'DL', rating: 4, comment: 'Great experience overall. Very knowledgeable and professional. Looking forward to continuing the swap!', date: '3 weeks ago', color: '#43BAD0' },
];

function StarRating({ rating }) {
    return (
        <div style={{ display: 'flex', gap: '3px' }}>
            {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} size={15} fill={i <= Math.round(rating) ? '#FFD700' : 'none'} color={i <= Math.round(rating) ? '#FFD700' : '#4a4a6a'} />
            ))}
        </div>
    );
}

export default function SkillDetailPage() {
    const { id } = useParams();
    const skill = ALL_SKILLS.find(s => s.id === parseInt(id)) || ALL_SKILLS[0];

    return (
        <div className="page-wrapper" style={{ padding: '80px 0 0' }}>
            {/* Breadcrumb */}
            <div style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border)', padding: '16px 0' }}>
                <div className="container">
                    <Link to="/browse" style={{ color: 'var(--text-muted)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', fontWeight: 500 }}>
                        <ArrowLeft size={16} /> Back to Browse
                    </Link>
                </div>
            </div>

            <div className="container" style={{ padding: '48px 24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '40px', alignItems: 'flex-start' }}>

                    {/* LEFT */}
                    <div>
                        {/* Header */}
                        <div style={{ marginBottom: '28px' }}>
                            <div style={{ display: 'flex', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' }}>
                                <span className="badge badge-primary">{skill.category}</span>
                                <span className="badge badge-teal">{skill.level}</span>
                                <span className="badge" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>
                                    <Clock size={11} /> {skill.available}
                                </span>
                            </div>
                            <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', marginBottom: '12px' }}>{skill.name}</h1>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div className="avatar-gradient" style={{ width: 36, height: 36, fontSize: '0.8rem', background: `linear-gradient(135deg, ${skill.color}, ${skill.color}88)` }}>
                                        {skill.initials}
                                    </div>
                                    <span style={{ fontWeight: 600 }}>{skill.instructor}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <StarRating rating={skill.rating} />
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{skill.rating} ({skill.reviews} reviews)</span>
                                </div>
                            </div>
                        </div>

                        {/* Intro Video */}
                        <div className="card" style={{ marginBottom: '28px', padding: 0, overflow: 'hidden' }}>
                            <div style={{ position: 'relative', background: '#000', width: '100%', height: '340px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {/* Fake video thumbnail/poster */}
                                <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.6 }} />

                                {/* Play Button */}
                                <button style={{
                                    background: 'rgba(255,255,255,0.15)', border: '2px solid rgba(255,255,255,0.8)', color: 'white',
                                    width: 72, height: 72, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    cursor: 'pointer', zIndex: 10, backdropFilter: 'blur(4px)', transition: 'all 0.2s'
                                }}
                                    onMouseOver={e => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.background = 'rgba(255,255,255,0.25)' }}
                                    onMouseOut={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.15)' }}>
                                    <PlayCircle size={36} style={{ marginLeft: '4px' }} />
                                </button>

                                {/* Duration Badge */}
                                <div style={{ position: 'absolute', bottom: 16, right: 16, background: 'rgba(0,0,0,0.7)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 500, backdropFilter: 'blur(4px)' }}>
                                    1:45
                                </div>
                            </div>
                            <div style={{ padding: '20px 24px', borderTop: '1px solid var(--border)' }}>
                                <h2 style={{ fontSize: '1.15rem', marginBottom: '6px' }}>Course Intro & Preview</h2>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                    Watch this short introduction from {skill.instructor} to learn what you'll cover in this skill swap.
                                </p>
                            </div>
                        </div>

                        {/* About the Instructor */}
                        <div className="card" style={{ marginBottom: '28px' }}>
                            <h2 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Globe size={18} color="var(--brand-primary)" /> About the Instructor
                            </h2>
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                <div className="avatar-gradient" style={{ width: 64, height: 64, fontSize: '1.2rem', background: `linear-gradient(135deg, ${skill.color}, ${skill.color}88)`, flexShrink: 0 }}>
                                    {skill.initials}
                                </div>
                                <div>
                                    <h3 style={{ marginBottom: '6px', fontSize: '1.05rem' }}>{skill.instructor}</h3>
                                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '0.92rem' }}>{skill.instructorBio}</p>
                                </div>
                            </div>
                        </div>

                        {/* What You'll Learn */}
                        <div className="card" style={{ marginBottom: '28px' }}>
                            <h2 style={{ fontSize: '1.2rem', marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <BookOpen size={18} color="var(--brand-primary)" /> What You'll Learn
                            </h2>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '12px' }}>
                                {(skill.whatYouLearn || []).map((item, i) => (
                                    <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                                        <CheckCircle size={16} color="#43BAD0" style={{ flexShrink: 0, marginTop: '2px' }} />
                                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.5' }}>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Skills Offered */}
                        <div className="card" style={{ marginBottom: '28px' }}>
                            <h2 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Award size={18} color="var(--brand-primary)" /> Topics Covered
                            </h2>
                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                {skill.tags.map(tag => (
                                    <span key={tag} style={{ background: 'rgba(108,99,255,0.1)', color: 'var(--brand-primary)', border: '1px solid rgba(108,99,255,0.25)', borderRadius: '8px', padding: '6px 16px', fontSize: '0.875rem', fontWeight: 500 }}>{tag}</span>
                                ))}
                            </div>
                        </div>

                        {/* Reviews */}
                        <div>
                            <h2 style={{ fontSize: '1.2rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <MessageCircle size={18} color="var(--brand-primary)" /> Student Reviews
                            </h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                {REVIEWS.map((r, i) => (
                                    <div key={i} className="card">
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <div className="avatar-gradient" style={{ width: 38, height: 38, fontSize: '0.8rem', background: `linear-gradient(135deg, ${r.color}, ${r.color}88)` }}>{r.initials}</div>
                                                <div>
                                                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{r.name}</div>
                                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{r.date}</div>
                                                </div>
                                            </div>
                                            <StarRating rating={r.rating} />
                                        </div>
                                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.7' }}>{r.comment}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* RIGHT STICKY PANEL */}
                    <div style={{ position: 'sticky', top: '90px' }}>
                        <div className="card" style={{ padding: '28px' }}>
                            {/* Swap indicator */}
                            <div style={{ background: 'rgba(67,186,208,0.08)', border: '1px solid rgba(67,186,208,0.25)', borderRadius: '12px', padding: '16px', marginBottom: '24px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                                    <Repeat size={16} color="#43BAD0" />
                                    <span style={{ color: '#43BAD0', fontWeight: 600, fontSize: '0.9rem' }}>Skill Exchange</span>
                                </div>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.6' }}>
                                    {skill.instructor} is looking to learn: <strong style={{ color: 'var(--text-primary)' }}>{skill.wants}</strong>
                                </p>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px', fontSize: '0.88rem' }}>
                                {[
                                    ['Level', skill.level],
                                    ['Availability', skill.available],
                                    ['Format', 'Online / In-person'],
                                    ['Duration', '1 hour per session'],
                                ].map(([k, v]) => (
                                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                                        <span style={{ color: 'var(--text-muted)' }}>{k}</span>
                                        <span style={{ fontWeight: 500 }}>{v}</span>
                                    </div>
                                ))}
                            </div>

                            <Link to="/login" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginBottom: '10px' }}>
                                Request Swap
                            </Link>
                            <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center' }}>
                                Save for Later
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
