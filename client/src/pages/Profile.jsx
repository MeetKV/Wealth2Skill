import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { User, Mail, Phone, MapPin, Briefcase, GraduationCap, Edit2, Save, Camera, Shield, Bell, Eye } from 'lucide-react'
import './Profile.css'

const Profile = () => {
    const { user, updateProfile } = useAuth()
    const [activeTab, setActiveTab] = useState('profile')
    const [isEditing, setIsEditing] = useState(false)
    const [profile, setProfile] = useState({
        name: user?.name || 'John Doe',
        email: user?.email || 'john@example.com',
        phone: user?.phone || '+91 98765 43210',
        location: 'Mumbai, India',
        bio: 'Passionate full-stack developer with 5+ years of experience. Love building scalable web applications.',
        skills: ['React', 'Node.js', 'Python', 'TypeScript', 'AWS'],
        experience: [
            { title: 'Senior Developer', company: 'TechCorp', duration: '2022 - Present' },
            { title: 'Full Stack Developer', company: 'StartupXYZ', duration: '2020 - 2022' }
        ],
        education: [
            { degree: 'B.Tech Computer Science', institution: 'IIT Mumbai', year: '2020' }
        ]
    })

    const stats = [
        { label: 'Courses Completed', value: 12 },
        { label: 'Jobs Completed', value: 28 },
        { label: 'Total Earned', value: '₹4.5L' },
        { label: 'Avg Rating', value: '4.8' }
    ]

    const handleSave = async () => {
        const result = await updateProfile({ name: profile.name, phone: profile.phone })
        if (result.success) {
            alert('Profile updated successfully!')
        } else {
            alert(result.error || 'Failed to update profile')
        }
        setIsEditing(false)
    }

    return (
        <div className="profile-page">
            {/* Profile Header */}
            <div className="profile-header-card">
                <div className="profile-cover"></div>
                <div className="profile-header-content">
                    <div className="avatar-section">
                        <div className="profile-avatar">
                            <span>👨‍💻</span>
                            <button className="avatar-edit"><Camera size={16} /></button>
                        </div>
                    </div>
                    <div className="profile-info">
                        <h1>{profile.name}</h1>
                        <p className="profile-title">Full Stack Developer • Freelancer</p>
                        <div className="profile-meta">
                            <span><MapPin size={14} />{profile.location}</span>
                            <span><Mail size={14} />{profile.email}</span>
                        </div>
                    </div>
                    <div className="profile-actions">
                        {isEditing ? (
                            <button className="btn btn-success" onClick={handleSave}><Save size={18} />Save Changes</button>
                        ) : (
                            <button className="btn btn-primary" onClick={() => setIsEditing(true)}><Edit2 size={18} />Edit Profile</button>
                        )}
                    </div>
                </div>
                <div className="profile-stats">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="stat-item">
                            <span className="stat-value">{stat.value}</span>
                            <span className="stat-label">{stat.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Tabs */}
            <div className="profile-tabs">
                <button className={`tab ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>Profile</button>
                <button className={`tab ${activeTab === 'security' ? 'active' : ''}`} onClick={() => setActiveTab('security')}>Security</button>
                <button className={`tab ${activeTab === 'notifications' ? 'active' : ''}`} onClick={() => setActiveTab('notifications')}>Notifications</button>
            </div>

            {/* Tab Content */}
            <div className="tab-content">
                {activeTab === 'profile' && (
                    <div className="profile-grid">
                        <div className="profile-card">
                            <h3>About Me</h3>
                            {isEditing ? (
                                <textarea className="form-input" value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} rows={4}></textarea>
                            ) : (
                                <p>{profile.bio}</p>
                            )}
                        </div>
                        <div className="profile-card">
                            <h3>Skills</h3>
                            <div className="skills-list">
                                {profile.skills.map((skill, idx) => (
                                    <span key={idx} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                        </div>
                        <div className="profile-card">
                            <h3><Briefcase size={18} />Experience</h3>
                            <div className="timeline-list">
                                {profile.experience.map((exp, idx) => (
                                    <div key={idx} className="timeline-item">
                                        <span className="item-title">{exp.title}</span>
                                        <span className="item-subtitle">{exp.company}</span>
                                        <span className="item-date">{exp.duration}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="profile-card">
                            <h3><GraduationCap size={18} />Education</h3>
                            <div className="timeline-list">
                                {profile.education.map((edu, idx) => (
                                    <div key={idx} className="timeline-item">
                                        <span className="item-title">{edu.degree}</span>
                                        <span className="item-subtitle">{edu.institution}</span>
                                        <span className="item-date">{edu.year}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'security' && (
                    <div className="settings-section">
                        <div className="setting-card">
                            <div className="setting-info">
                                <Shield size={20} />
                                <div><h4>Change Password</h4><p>Update your password regularly for security</p></div>
                            </div>
                            <button className="btn btn-secondary">Change</button>
                        </div>
                        <div className="setting-card">
                            <div className="setting-info">
                                <Eye size={20} />
                                <div><h4>Two-Factor Authentication</h4><p>Add an extra layer of security</p></div>
                            </div>
                            <button className="btn btn-success">Enable</button>
                        </div>
                    </div>
                )}

                {activeTab === 'notifications' && (
                    <div className="settings-section">
                        <div className="setting-card">
                            <div className="setting-info">
                                <Bell size={20} />
                                <div><h4>Email Notifications</h4><p>Receive updates via email</p></div>
                            </div>
                            <label className="toggle"><input type="checkbox" defaultChecked /><span className="slider"></span></label>
                        </div>
                        <div className="setting-card">
                            <div className="setting-info">
                                <Bell size={20} />
                                <div><h4>Job Alerts</h4><p>Get notified about new job opportunities</p></div>
                            </div>
                            <label className="toggle"><input type="checkbox" defaultChecked /><span className="slider"></span></label>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Profile
