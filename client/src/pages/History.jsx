import { useState, useEffect } from 'react'
import api from '../services/api'
import { GraduationCap, Briefcase, Wallet, TrendingUp, Calendar, Filter, Download } from 'lucide-react'
import './History.css'

const iconMap = {
    GraduationCap,
    Briefcase,
    Wallet,
    TrendingUp
}

const History = () => {
    const [timeline, setTimeline] = useState([])
    const [stats, setStats] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchActivity()
    }, [])

    const fetchActivity = async () => {
        try {
            const [activityRes, statsRes] = await Promise.all([
                api.get('/dashboard/activity'),
                api.get('/dashboard/stats')
            ])

            if (activityRes.data.success) {
                setTimeline(activityRes.data.activities.map(a => ({
                    ...a,
                    date: new Date(a.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                    IconComponent: iconMap[a.icon] || GraduationCap
                })))
            }

            if (statsRes.data.success) {
                const s = statsRes.data.stats
                setStats([
                    { label: 'Courses Completed', value: String(s.coursesCompleted), period: 'All Time' },
                    { label: 'Jobs Completed', value: String(s.jobsCompleted), period: 'All Time' },
                    { label: 'Courses Enrolled', value: String(s.coursesEnrolled), period: 'All Time' },
                    { label: 'Learning Streak', value: `${s.learningStreak} days`, period: 'Last 30 Days' }
                ])
            }
        } catch (error) {
            console.error('Failed to fetch activity:', error)
        } finally {
            setLoading(false)
        }
    }

    if (loading) return <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>Loading activity...</div>

    return (
        <div className="history-page">
            <div className="page-header">
                <div>
                    <h1>Activity History</h1>
                    <p>Your complete learning and earning journey</p>
                </div>
            </div>

            {/* Stats */}
            <div className="history-stats">
                {stats.map((stat, idx) => (
                    <div key={idx} className="stat-card">
                        <span className="stat-value">{stat.value}</span>
                        <span className="stat-label">{stat.label}</span>
                    </div>
                ))}
            </div>

            {/* Timeline */}
            <div className="timeline-section">
                <h2>Timeline</h2>
                {timeline.length === 0 ? (
                    <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>
                        No activity yet. Enroll in courses or apply for jobs to see your history here.
                    </div>
                ) : (
                    <div className="timeline">
                        {timeline.map((item, idx) => (
                            <div key={item.id} className="timeline-item">
                                <div className="timeline-marker">
                                    <div className={`marker-dot ${item.color}`}>
                                        <item.IconComponent size={16} />
                                    </div>
                                    {idx < timeline.length - 1 && <div className="marker-line"></div>}
                                </div>
                                <div className="timeline-content">
                                    <div className="content-header">
                                        <h3>{item.title}</h3>
                                        <span className="timeline-date"><Calendar size={14} />{item.date}</span>
                                    </div>
                                    <p>{item.subtitle}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default History
