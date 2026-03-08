import { useState } from 'react';
import { User, Lock, Bell, Shield, Save, Camera } from 'lucide-react';

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState('profile');

    // Form states
    const [profile, setProfile] = useState({
        name: 'Alex Chen',
        title: 'Senior Full-Stack Engineer',
        location: 'Bangalore, India',
        bio: 'Passionate about building scalable web apps and teaching others. Love continuous learning and believe skills should be shared freely.',
        twitter: '',
        github: '',
    });

    const handleProfileChange = e => setProfile({ ...profile, [e.target.name]: e.target.value });

    return (
        <div className="page-wrapper" style={{ padding: '80px 0 40px', minHeight: 'calc(100vh - 64px)' }}>
            <div className="container" style={{ maxWidth: '1000px' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '32px' }}>Settings</h1>

                <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '40px', alignItems: 'flex-start' }} className="settings-layout">

                    {/* Sidebar */}
                    <div className="glass-box" style={{ padding: '16px 12px' }}>
                        <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            {[
                                { id: 'profile', icon: User, label: 'Edit Profile' },
                                { id: 'account', icon: Lock, label: 'Account Security' },
                                { id: 'notifications', icon: Bell, label: 'Notifications' },
                                { id: 'privacy', icon: Shield, label: 'Privacy' },
                            ].map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: '12px',
                                        padding: '12px 16px', borderRadius: '10px',
                                        background: activeTab === tab.id ? 'var(--brand-gradient)' : 'transparent',
                                        color: activeTab === tab.id ? 'white' : 'var(--text-secondary)',
                                        border: 'none', cursor: 'pointer', textAlign: 'left',
                                        fontWeight: activeTab === tab.id ? 600 : 500,
                                        fontSize: '0.95rem', transition: 'all 0.2s',
                                    }}
                                >
                                    <tab.icon size={18} /> {tab.label}
                                </button>
                            ))}
                        </nav>
                    </div>

                    {/* Content */}
                    <div className="glass-box" style={{ padding: '40px' }}>

                        {activeTab === 'profile' && (
                            <div className="animate-fade-in">
                                <h2 style={{ fontSize: '1.4rem', marginBottom: '24px' }}>Public Profile</h2>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '36px' }}>
                                    <div className="avatar-gradient" style={{ width: 80, height: 80, fontSize: '1.6rem' }}>AC</div>
                                    <div>
                                        <button className="btn btn-secondary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                                            <Camera size={14} /> Change Avatar
                                        </button>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>JPG, GIF or PNG. 1MB max.</p>
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                                    <div className="input-group">
                                        <label>Full Name</label>
                                        <input name="name" className="input" value={profile.name} onChange={handleProfileChange} />
                                    </div>
                                    <div className="input-group">
                                        <label>Location</label>
                                        <input name="location" className="input" placeholder="e.g. San Francisco, CA" value={profile.location} onChange={handleProfileChange} />
                                    </div>
                                </div>

                                <div className="input-group" style={{ marginBottom: '20px' }}>
                                    <label>Professional Title</label>
                                    <input name="title" className="input" placeholder="e.g. Product Designer" value={profile.title} onChange={handleProfileChange} />
                                </div>

                                <div className="input-group" style={{ marginBottom: '24px' }}>
                                    <label>Bio</label>
                                    <textarea name="bio" className="input" rows="4" value={profile.bio} onChange={handleProfileChange} />
                                </div>

                                <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', marginTop: '36px' }}>Social Links</h3>
                                <div className="input-group" style={{ marginBottom: '20px' }}>
                                    <label>Twitter Profile</label>
                                    <input name="twitter" className="input" placeholder="https://twitter.com/username" value={profile.twitter} onChange={handleProfileChange} />
                                </div>
                                <div className="input-group" style={{ marginBottom: '32px' }}>
                                    <label>GitHub Profile</label>
                                    <input name="github" className="input" placeholder="https://github.com/username" value={profile.github} onChange={handleProfileChange} />
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '24px', borderTop: '1px solid var(--border)' }}>
                                    <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <Save size={16} /> Save Changes
                                    </button>
                                </div>
                            </div>
                        )}

                        {activeTab === 'account' && (
                            <div className="animate-fade-in">
                                <h2 style={{ fontSize: '1.4rem', marginBottom: '24px' }}>Account Security</h2>

                                <div className="input-group" style={{ marginBottom: '20px' }}>
                                    <label>Email Address</label>
                                    <input className="input" type="email" defaultValue="alex@example.com" />
                                </div>

                                <div className="input-group" style={{ marginBottom: '20px' }}>
                                    <label>Current Password</label>
                                    <input className="input" type="password" placeholder="••••••••" />
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '32px' }}>
                                    <div className="input-group">
                                        <label>New Password</label>
                                        <input className="input" type="password" placeholder="••••••••" />
                                    </div>
                                    <div className="input-group">
                                        <label>Confirm New Password</label>
                                        <input className="input" type="password" placeholder="••••••••" />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '24px', borderTop: '1px solid var(--border)' }}>
                                    <button className="btn btn-primary">Update Password</button>
                                </div>
                            </div>
                        )}

                        {/* Dummy states for notifications and privacy */}
                        {(activeTab === 'notifications' || activeTab === 'privacy') && (
                            <div className="animate-fade-in" style={{ textAlign: 'center', padding: '60px 0' }}>
                                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                                    {activeTab === 'notifications' ? <Bell size={28} color="var(--text-muted)" /> : <Shield size={28} color="var(--text-muted)" />}
                                </div>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Coming Soon</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>These settings will be available in the next update.</p>
                            </div>
                        )}

                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .animate-fade-in { animation: fadeIn 0.3s ease forwards; }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(5px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                
                @media (max-width: 768px) {
                    .settings-layout {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}} />
        </div>
    );
}
