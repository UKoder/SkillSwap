import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Video, UploadCloud, CheckCircle, ArrowRight, ArrowLeft,
    Sparkles, AlertCircle, PlayCircle
} from 'lucide-react';

export default function AddSkillPage() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [videoFile, setVideoFile] = useState(null);
    const [videoPreview, setVideoPreview] = useState(null);
    const fileInputRef = useRef(null);

    // Form Details
    const [form, setForm] = useState({
        name: '',
        category: 'Technology',
        level: 'Beginner',
        description: '',
    });

    // Mock AI analysis results
    const [aiResults, setAiResults] = useState(null);

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.type.startsWith('video/')) {
            setVideoFile(file);
            setVideoPreview(URL.createObjectURL(file));
        }
    };

    const handleAnalyze = () => {
        setIsAnalyzing(true);
        // Simulate a 3-second AI analysis
        setTimeout(() => {
            setIsAnalyzing(false);
            setAiResults({
                overallScore: 84,
                clarity: 'Good',
                energy: 'Excellent',
                lighting: 'Needs Improvement',
                tips: [
                    'Great enthusiasm and clear speech!',
                    'Your face is slightly shadowed. Try facing a window or turning on a front-facing light.',
                    'The skill topics you mentioned match your title perfectly.'
                ]
            });
            setStep(3);
        }, 3000);
    };

    const handlePublish = () => {
        // Here we would normally send to backend
        navigate('/profile');
    };

    return (
        <div className="page-wrapper" style={{ padding: '80px 0', minHeight: 'calc(100vh - 64px)' }}>
            <div className="container" style={{ maxWidth: '700px' }}>

                {/* Header */}
                <div style={{ marginBottom: '32px', textAlign: 'center' }}>
                    <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Add a New Skill</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Share your knowledge and start swapping</p>
                </div>

                {/* Progress Steps */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '40px' }}>
                    {[
                        { num: 1, label: 'Details' },
                        { num: 2, label: 'Intro Video' },
                        { num: 3, label: 'AI Feedback' }
                    ].map((s, i) => (
                        <div key={s.num} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{
                                width: 36, height: 36, borderRadius: '50%',
                                background: step >= s.num ? 'var(--brand-primary)' : 'var(--bg-card)',
                                border: step >= s.num ? 'none' : '2px solid var(--border)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontWeight: 700, fontSize: '0.9rem', color: step >= s.num ? 'white' : 'var(--text-muted)',
                                transition: 'all 0.3s',
                            }}>
                                {step > s.num ? <CheckCircle size={18} /> : s.num}
                            </div>
                            <span style={{ fontSize: '0.9rem', fontWeight: step === s.num ? 600 : 400, color: step >= s.num ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                                {s.label}
                            </span>
                            {i < 2 && <div style={{ width: 40, height: 2, background: step > s.num ? 'var(--brand-primary)' : 'var(--border)' }} />}
                        </div>
                    ))}
                </div>

                {/* Card Container */}
                <div className="glass-box" style={{ padding: '40px' }}>

                    {/* STEP 1: Details */}
                    {step === 1 && (
                        <div className="animate-fade-in">
                            <div className="input-group">
                                <label>Skill Name (What are you teaching?)</label>
                                <input name="name" type="text" className="input" placeholder="e.g. Advanced React Patterns" value={form.name} onChange={handleChange} />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                <div className="input-group">
                                    <label>Category</label>
                                    <select name="category" className="input" value={form.category} onChange={handleChange}>
                                        <option>Technology</option>
                                        <option>Design</option>
                                        <option>Music</option>
                                        <option>Language</option>
                                        <option>Fitness</option>
                                    </select>
                                </div>
                                <div className="input-group">
                                    <label>Level</label>
                                    <select name="level" className="input" value={form.level} onChange={handleChange}>
                                        <option>Beginner</option>
                                        <option>Intermediate</option>
                                        <option>Advanced</option>
                                    </select>
                                </div>
                            </div>

                            <div className="input-group" style={{ marginBottom: '32px' }}>
                                <label>Short Description</label>
                                <textarea name="description" className="input" placeholder="Briefly describe what a student will learn from you..." rows="4" value={form.description} onChange={handleChange} />
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                                <button className="btn btn-ghost" onClick={() => navigate('/profile')}>Cancel</button>
                                <button className="btn btn-primary" onClick={() => setStep(2)}>
                                    Next: Intro Video <ArrowRight size={18} />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* STEP 2: Video Upload */}
                    {step === 2 && !isAnalyzing && (
                        <div className="animate-fade-in">
                            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                                <h2 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Record or Upload your Intro</h2>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                    A 30-60 second video introducing yourself and the skill. Our AI will analyze it to help you put your best foot forward.
                                </p>
                            </div>

                            {!videoPreview ? (
                                <div
                                    onClick={() => fileInputRef.current?.click()}
                                    style={{
                                        border: '2px dashed var(--border)', borderRadius: '16px', padding: '60px 20px',
                                        textAlign: 'center', cursor: 'pointer', background: 'rgba(255,255,255,0.02)',
                                        transition: 'all 0.2s', marginBottom: '32px'
                                    }}
                                    onMouseOver={e => e.currentTarget.style.borderColor = 'var(--brand-primary)'}
                                    onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border)'}
                                >
                                    <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(108,99,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                                        <UploadCloud size={32} color="var(--brand-primary)" />
                                    </div>
                                    <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Click to upload video</h3>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>MP4, WebM or MOV (Max 50MB)</p>
                                    <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="video/*" style={{ display: 'none' }} />
                                </div>
                            ) : (
                                <div style={{ marginBottom: '32px', borderRadius: '16px', overflow: 'hidden', background: '#000', position: 'relative' }}>
                                    <video src={videoPreview} controls style={{ width: '100%', maxHeight: '350px', display: 'block' }} />
                                    <button
                                        onClick={() => { setVideoFile(null); setVideoPreview(null); }}
                                        style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(0,0,0,0.6)', border: 'none', color: 'white', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.8rem' }}
                                    >
                                        Remove
                                    </button>
                                </div>
                            )}

                            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                                <button className="btn btn-ghost" onClick={() => setStep(1)}>
                                    <ArrowLeft size={18} /> Back
                                </button>
                                <button
                                    className="btn btn-primary"
                                    disabled={!videoFile}
                                    onClick={handleAnalyze}
                                    style={{ opacity: videoFile ? 1 : 0.5 }}
                                >
                                    <Sparkles size={18} /> Analyze with AI
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Analyzing State */}
                    {isAnalyzing && (
                        <div className="animate-fade-in" style={{ textAlign: 'center', padding: '60px 20px' }}>
                            <div className="orb-pulse" style={{ width: 80, height: 80, margin: '0 auto 32px', borderRadius: '50%', background: 'var(--brand-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 40px rgba(108,99,255,0.4)' }}>
                                <Sparkles size={36} color="white" />
                            </div>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>AI is analyzing your video...</h2>
                            <p style={{ color: 'var(--text-secondary)' }}>Checking clarity, energy, and audio quality.</p>
                        </div>
                    )}

                    {/* STEP 3: AI Results */}
                    {step === 3 && aiResults && (
                        <div className="animate-fade-in">
                            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                                <div style={{
                                    width: 80, height: 80, margin: '0 auto 16px', borderRadius: '50%',
                                    background: 'rgba(34,197,94,0.1)', border: '2px solid #22c55e',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                                }}>
                                    <span style={{ fontSize: '2rem', fontWeight: 800, color: '#22c55e' }}>{aiResults.overallScore}</span>
                                </div>
                                <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Your Video Looked Great!</h2>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Your intro is ready to secure you some amazing swaps.</p>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '24px' }}>
                                {[
                                    ['Clarity', aiResults.clarity, 'var(--brand-primary)'],
                                    ['Energy', aiResults.energy, '#22c55e'],
                                    ['Lighting', aiResults.lighting, '#f59e0b']
                                ].map(([label, val, color]) => (
                                    <div key={label} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '16px', textAlign: 'center', border: '1px solid var(--border)' }}>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>{label}</div>
                                        <div style={{ fontWeight: 600, color }}>{val}</div>
                                    </div>
                                ))}
                            </div>

                            <div style={{ background: 'rgba(108,99,255,0.08)', borderRadius: '12px', padding: '20px', border: '1px solid rgba(108,99,255,0.2)', marginBottom: '32px' }}>
                                <h3 style={{ fontSize: '1rem', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <AlertCircle size={16} color="var(--brand-primary)" /> AI Feedback
                                </h3>
                                <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    {aiResults.tips.map((tip, i) => (
                                        <li key={i}>{tip}</li>
                                    ))}
                                </ul>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                                <button className="btn btn-ghost" onClick={() => { setStep(2); setAiResults(null); }}>
                                    <Video size={18} /> Retake Video
                                </button>
                                <button className="btn btn-primary" onClick={handlePublish}>
                                    Publish Skill <CheckCircle size={18} />
                                </button>
                            </div>
                        </div>
                    )}

                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes pulse-ring {
                    0% { transform: scale(0.9); box-shadow: 0 0 0 0 rgba(108,99,255,0.7); }
                    70% { transform: scale(1); box-shadow: 0 0 0 20px rgba(108,99,255,0); }
                    100% { transform: scale(0.9); box-shadow: 0 0 0 0 rgba(108,99,255,0); }
                }
                .orb-pulse { animation: pulse-ring 2s infinite; }
                .animate-fade-in { animation: fadeIn 0.4s ease forwards; }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}} />
        </div>
    );
}
