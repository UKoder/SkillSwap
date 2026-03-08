import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Star, Repeat, SlidersHorizontal, X } from 'lucide-react';

const ALL_SKILLS = [
    { id: 1, name: 'Full-Stack Web Development', instructor: 'Alex Chen', initials: 'AC', rating: 4.9, reviews: 34, wants: 'Graphic Design', tags: ['React', 'Node.js', 'MongoDB'], category: 'Technology', color: '#6C63FF', available: 'Weekends', level: 'Intermediate' },
    { id: 2, name: 'UI/UX Design Fundamentals', instructor: 'Priya Sharma', initials: 'PS', rating: 4.8, reviews: 21, wants: 'Video Editing', tags: ['Figma', 'Prototyping', 'Research'], category: 'Design', color: '#FF6B9D', available: 'Evenings', level: 'Beginner' },
    { id: 3, name: 'Guitar — From Zero to Hero', instructor: 'Marcus Lee', initials: 'ML', rating: 5.0, reviews: 17, wants: 'Photography', tags: ['Acoustic', 'Music Theory', 'Chords'], category: 'Music', color: '#43BAD0', available: 'Flexible', level: 'Beginner' },
    { id: 4, name: 'Python & Machine Learning', instructor: 'Sofia Ortiz', initials: 'SO', rating: 4.7, reviews: 28, wants: 'Data Visualization', tags: ['Python', 'TensorFlow', 'Pandas'], category: 'Technology', color: '#FFD700', available: 'Weekdays', level: 'Advanced' },
    { id: 5, name: 'Digital Photography', instructor: 'James Wilson', initials: 'JW', rating: 4.9, reviews: 12, wants: 'Illustration', tags: ['Lightroom', 'Composition', 'Editing'], category: 'Photography', color: '#FF8C42', available: 'Weekends', level: 'Intermediate' },
    { id: 6, name: 'Personal Finance & Investing', instructor: 'Anika Patel', initials: 'AP', rating: 4.8, reviews: 40, wants: 'Yoga & Meditation', tags: ['Stocks', 'Budgeting', 'Crypto'], category: 'Finance', color: '#7FD858', available: 'Flexible', level: 'Beginner' },
    { id: 7, name: 'Spanish for Beginners', instructor: 'Carlos Mendez', initials: 'CM', rating: 4.6, reviews: 55, wants: 'English Writing', tags: ['Conversation', 'Grammar', 'Culture'], category: 'Languages', color: '#EC4899', available: 'Evenings', level: 'Beginner' },
    { id: 8, name: 'Yoga & Mindfulness', instructor: 'Leila Hassan', initials: 'LH', rating: 5.0, reviews: 31, wants: 'Cooking', tags: ['Hatha', 'Meditation', 'Breathing'], category: 'Fitness', color: '#8B5CF6', available: 'Mornings', level: 'Beginner' },
    { id: 9, name: 'Video Editing & Motion Graphics', instructor: 'Tom Park', initials: 'TP', rating: 4.8, reviews: 19, wants: '3D Modeling', tags: ['Premiere', 'After Effects', 'DaVinci'], category: 'Design', color: '#F59E0B', available: 'Weekdays', level: 'Intermediate' },
    { id: 10, name: 'Cooking — Italian Cuisine', instructor: 'Giulia Rossi', initials: 'GR', rating: 4.9, reviews: 24, wants: 'Photography', tags: ['Pasta', 'Sauces', 'Presentation'], category: 'Cooking', color: '#EF4444', available: 'Weekends', level: 'Any' },
    { id: 11, name: 'Blockchain & Web3 Dev', instructor: 'Nathan Kim', initials: 'NK', rating: 4.7, reviews: 15, wants: 'Cybersecurity', tags: ['Solidity', 'Ethereum', 'DeFi'], category: 'Technology', color: '#10B981', available: 'Flexible', level: 'Advanced' },
    { id: 12, name: 'Acrylic & Watercolor Painting', instructor: 'Maya Johnson', initials: 'MJ', rating: 4.9, reviews: 22, wants: 'Piano', tags: ['Color Theory', 'Techniques', 'Landscapes'], category: 'Design', color: '#F97316', available: 'Weekends', level: 'Beginner' },
];

const CATEGORIES = ['All', 'Technology', 'Design', 'Music', 'Photography', 'Languages', 'Finance', 'Fitness', 'Cooking'];

function StarRating({ rating }) {
    return (
        <div style={{ display: 'flex', gap: '2px' }}>
            {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} size={13} fill={i <= Math.round(rating) ? '#FFD700' : 'none'} color={i <= Math.round(rating) ? '#FFD700' : '#4a4a6a'} />
            ))}
        </div>
    );
}

export default function BrowsePage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedLevel, setSelectedLevel] = useState('All');
    const [sortBy, setSortBy] = useState('rating');
    const [showFilters, setShowFilters] = useState(false);

    const filtered = useMemo(() => {
        let result = ALL_SKILLS.filter(s => {
            const matchSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                s.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                s.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
            const matchCat = selectedCategory === 'All' || s.category === selectedCategory;
            const matchLevel = selectedLevel === 'All' || s.level === selectedLevel || s.level === 'Any';
            return matchSearch && matchCat && matchLevel;
        });

        if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);
        else if (sortBy === 'reviews') result.sort((a, b) => b.reviews - a.reviews);
        return result;
    }, [searchTerm, selectedCategory, selectedLevel, sortBy]);

    return (
        <div className="page-wrapper">
            {/* Page Header */}
            <div style={{ background: 'var(--bg-surface)', padding: '48px 0 32px', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', marginBottom: '8px' }}>
                        Browse <span className="gradient-text">Skills</span>
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '28px' }}>
                        Find the perfect skill to swap. {ALL_SKILLS.length} listings available.
                    </p>

                    {/* Search Bar */}
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        <div className="search-bar" style={{ flex: 1, minWidth: '260px' }}>
                            <Search size={18} color="var(--text-muted)" />
                            <input
                                placeholder="Search skills, instructors, or topics..."
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                            />
                            {searchTerm && (
                                <button onClick={() => setSearchTerm('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                                    <X size={16} />
                                </button>
                            )}
                        </div>
                        <button
                            className="btn btn-ghost"
                            onClick={() => setShowFilters(!showFilters)}
                            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                        >
                            <SlidersHorizontal size={16} />
                            Filters
                        </button>
                    </div>

                    {/* Filter Row */}
                    {showFilters && (
                        <div style={{ display: 'flex', gap: '12px', marginTop: '16px', flexWrap: 'wrap' }}>
                            <select className="input" style={{ maxWidth: '200px' }} value={selectedLevel} onChange={e => setSelectedLevel(e.target.value)}>
                                <option value="All">All Levels</option>
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Advanced">Advanced</option>
                            </select>
                            <select className="input" style={{ maxWidth: '200px' }} value={sortBy} onChange={e => setSortBy(e.target.value)}>
                                <option value="rating">Sort by Rating</option>
                                <option value="reviews">Sort by Reviews</option>
                            </select>
                        </div>
                    )}
                </div>
            </div>

            <div className="container" style={{ padding: '40px 24px' }}>
                {/* Category Tabs */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '36px' }}>
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={selectedCategory === cat ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm'}
                            style={{ fontSize: '0.82rem' }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Results count */}
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '24px' }}>
                    Showing <strong style={{ color: 'var(--text-secondary)' }}>{filtered.length}</strong> results
                    {selectedCategory !== 'All' && ` in ${selectedCategory}`}
                </p>

                {/* Grid */}
                {filtered.length > 0 ? (
                    <div className="grid-3">
                        {filtered.map(skill => (
                            <Link to={`/skill/${skill.id}`} key={skill.id} style={{ textDecoration: 'none' }}>
                                <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <div>
                                            <span className="badge badge-primary" style={{ marginBottom: '4px' }}>{skill.category}</span>
                                        </div>
                                        <div className="avatar-gradient" style={{ width: 40, height: 40, fontSize: '0.85rem', background: `linear-gradient(135deg, ${skill.color}, ${skill.color}88)` }}>
                                            {skill.initials}
                                        </div>
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '1rem', marginBottom: '4px' }}>{skill.name}</h3>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '0.83rem' }}>by {skill.instructor}</p>
                                    </div>
                                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                        {skill.tags.map(t => (
                                            <span key={t} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '6px', padding: '2px 10px', fontSize: '0.74rem', color: 'var(--text-secondary)' }}>{t}</span>
                                        ))}
                                    </div>
                                    <div style={{ background: 'rgba(67,186,208,0.06)', border: '1px solid rgba(67,186,208,0.2)', borderRadius: '10px', padding: '9px 14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Repeat size={13} color="#43BAD0" />
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Wants: <strong style={{ color: '#43BAD0' }}>{skill.wants}</strong></span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            <StarRating rating={skill.rating} />
                                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{skill.rating} ({skill.reviews})</span>
                                        </div>
                                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{skill.available}</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', padding: '80px 0' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🔍</div>
                        <h3 style={{ marginBottom: '8px' }}>No skills found</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>Try a different search term or category.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
