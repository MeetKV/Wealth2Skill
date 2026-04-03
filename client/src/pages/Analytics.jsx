import { useState, useEffect } from 'react'
import api from '../services/api'
import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js'
import { TrendingUp, TrendingDown, GraduationCap, Briefcase, Target } from 'lucide-react'
import './Analytics.css'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const Analytics = () => {
    const [analyticsData, setAnalyticsData] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchAnalytics()
    }, [])

    const fetchAnalytics = async () => {
        try {
            const [analyticsRes, statsRes] = await Promise.all([
                api.get('/dashboard/analytics'),
                api.get('/dashboard/stats')
            ])

            const analytics = analyticsRes.data.success ? analyticsRes.data.analytics : {}
            const stats = statsRes.data.success ? statsRes.data.stats : {}

            setAnalyticsData({ ...analytics, ...stats })
        } catch (error) {
            console.error('Failed to fetch analytics:', error)
        } finally {
            setLoading(false)
        }
    }

    if (loading) return <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>Loading analytics...</div>

    const summaryStats = [
        { label: 'Courses Enrolled', value: String(analyticsData?.coursesEnrolled || 0), change: 'All time', positive: true, icon: GraduationCap },
        { label: 'Courses Completed', value: String(analyticsData?.coursesCompleted || 0), change: 'All time', positive: true, icon: GraduationCap },
        { label: 'Jobs Completed', value: String(analyticsData?.jobsCompleted || 0), change: 'All time', positive: true, icon: Briefcase },
        { label: 'Learning Streak', value: `${analyticsData?.learningStreak || 0} days`, change: 'Last 30 days', positive: true, icon: Target },
    ]

    const skillLabels = analyticsData?.skills?.map(s => s.name) || ['No skills yet']
    const skillValues = analyticsData?.skills?.map(s => s.count) || [0]

    const skillProgress = {
        labels: skillLabels,
        datasets: [{
            label: 'Job Applications',
            data: skillValues,
            backgroundColor: '#6366f1',
            borderRadius: 8
        }]
    }

    return (
        <div className="analytics-page">
            <div className="page-header">
                <h1>Analytics Dashboard</h1>
                <p>Track your skill growth and learning progress</p>
            </div>

            {/* Summary Stats */}
            <div className="stats-grid">
                {summaryStats.map((stat, idx) => (
                    <div key={idx} className="stat-card">
                        <div className="stat-icon"><stat.icon size={24} /></div>
                        <div className="stat-info">
                            <span className="stat-value">{stat.value}</span>
                            <span className="stat-label">{stat.label}</span>
                            <span className={`stat-change ${stat.positive ? 'positive' : 'negative'}`}>
                                {stat.positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                                {stat.change}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Skill Chart */}
            <div className="charts-row single">
                <div className="chart-card">
                    <h3>Skills from Job Applications</h3>
                    <div className="chart-container">
                        {skillLabels[0] !== 'No skills yet' ? (
                            <Bar data={skillProgress} options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                indexAxis: 'y',
                                plugins: { legend: { display: false } },
                                scales: {
                                    x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b', stepSize: 1 } },
                                    y: { grid: { display: false }, ticks: { color: '#94a3b8' } }
                                }
                            }} />
                        ) : (
                            <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>
                                Apply for jobs to see your skill analytics here.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Analytics
