import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import api from '../services/api'
import {
    TrendingUp,
    TrendingDown,
    GraduationCap,
    Briefcase,
    Wallet,
    ArrowRight,
    Play,
    Clock,
    Star,
    ChevronRight,
    Target,
    Award,
    Zap
} from 'lucide-react'
import { Line } from 'react-chartjs-2'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js'
import './Dashboard.css'

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
)

const Dashboard = () => {
    const { user } = useAuth()
    const [greeting, setGreeting] = useState('')
    const [stats, setStats] = useState({
        coursesCompleted: 0,
        coursesEnrolled: 0,
        jobsCompleted: 0,
        totalEarnings: 0,
        portfolioValue: 0,
        learningPoints: 0
    })
    const [continueLearning, setContinueLearning] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const hour = new Date().getHours()
        if (hour < 12) setGreeting('Good Morning')
        else if (hour < 17) setGreeting('Good Afternoon')
        else setGreeting('Good Evening')

        fetchDashboardData()
    }, [])

    const fetchDashboardData = async () => {
        try {
            // Fetch Stats
            const statsRes = await api.get('/dashboard/stats')
            if (statsRes.data.success) {
                setStats(prev => ({
                    ...prev,
                    coursesCompleted: statsRes.data.stats.coursesCompleted || 0,
                    coursesEnrolled: statsRes.data.stats.coursesEnrolled || 0,
                    totalEarnings: statsRes.data.stats.totalEarnings || 0,
                    learningPoints: statsRes.data.stats.learningStreak || 0,
                    jobsCompleted: statsRes.data.stats.jobsCompleted || prev.jobsCompleted,
                    portfolioValue: statsRes.data.stats.portfolioValue || prev.portfolioValue
                }))
            }

            // Fetch My Courses for "Continue Learning"
            const coursesRes = await api.get('/courses/my-courses')
            if (coursesRes.data.success) {
                setContinueLearning(coursesRes.data.courses.filter(c => c.progress < 100).slice(0, 3))
            }
        } catch (error) {
            console.error('Failed to fetch dashboard data', error)
        } finally {
            setLoading(false)
        }
    }

    // Process stats for display
    const displayStats = [
        {
            icon: GraduationCap,
            label: 'Courses Completed',
            value: stats.coursesCompleted || 0,
            change: '+0 this month',
            positive: true,
            color: 'primary'
        },
        {
            icon: Briefcase,
            label: 'Jobs Completed',
            value: stats.jobsCompleted || 0,
            change: '+0 this week',
            positive: true,
            color: 'secondary'
        },
        {
            icon: Wallet,
            label: 'Total Earnings',
            value: `₹${(stats.totalEarnings || 0).toLocaleString()}`,
            change: '+0%',
            positive: true,
            color: 'accent'
        },
        {
            icon: TrendingUp,
            label: 'Portfolio Value',
            value: `₹${(stats.portfolioValue || 0).toLocaleString()}`,
            change: '+0%',
            positive: true,
            color: 'success'
        }
    ]

    const chartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Earnings',
                data: [0, 0, 0, 0, 0, 0],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                fill: true,
                tension: 0.4,
            },
            {
                label: 'Investments',
                data: [0, 0, 0, 0, 0, 0],
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                fill: true,
                tension: 0.4,
            }
        ]
    }

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    color: '#94a3b8',
                    usePointStyle: true,
                    padding: 20
                }
            }
        },
        scales: {
            x: {
                grid: { color: 'rgba(255,255,255,0.05)' },
                ticks: { color: '#64748b' }
            },
            y: {
                grid: { color: 'rgba(255,255,255,0.05)' },
                ticks: { color: '#64748b' }
            }
        }
    }

    const recentActivity = []

    const quickActions = [
        { label: 'Find Jobs', icon: Briefcase, link: '/earn', color: 'secondary' },
        { label: 'Browse Courses', icon: GraduationCap, link: '/learn', color: 'secondary' },
        { label: 'Invest Now', icon: TrendingUp, link: '/invest', color: 'secondary' },
        { label: 'View Wallet', icon: Wallet, link: '/wallet', color: 'secondary' },
    ]

    return (
        <div className="dashboard">
            {/* Header */}
            <div className="dashboard-header">
                <div className="welcome-section">
                    <h1>{greeting}, <span className="text-gradient">{user?.name || 'User'}</span>! 👋</h1>
                    <p>Here's what's happening with your learning and earning journey.</p>
                </div>
                <div className="quick-actions">
                    {quickActions.map((action, index) => (
                        <Link key={index} to={action.link} className={`quick-action-btn ${action.color}`}>
                            <action.icon size={18} />
                            <span>{action.label}</span>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
                {displayStats.map((stat, index) => (
                    <div key={index} className="card stat-card">
                        <div className={`stat-icon ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                        <div className="stat-content">
                            <span className="stat-value">{stat.value}</span>
                            <span className="stat-label">{stat.label}</span>
                            <span className={`stat-change ${stat.positive ? 'positive' : 'negative'}`}>
                                {stat.positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                                {stat.change}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="dashboard-grid">
                {/* Chart Section */}
                <div className="card chart-card">
                    <div className="card-header">
                        <h3 className="card-title">Earnings & Investments</h3>
                        <select className="chart-period">
                            <option>Last 6 Months</option>
                            <option>Last Year</option>
                            <option>All Time</option>
                        </select>
                    </div>
                    <div className="chart-container">
                        <Line data={chartData} options={chartOptions} />
                    </div>
                </div>

                {/* Continue Learning */}
                <div className="card continue-learning-card">
                    <div className="card-header">
                        <h3 className="card-title">Continue Learning</h3>
                        <Link to="/learn/my-courses" className="see-all-link">
                            See All <ChevronRight size={16} />
                        </Link>
                    </div>
                    <div className="learning-list">
                        {continueLearning.map((course) => (
                            <div key={course.id} className="learning-item">
                                <div className="learning-icon">{course.image}</div>
                                <div className="learning-info">
                                    <h4>{course.title}</h4>
                                    <div className="learning-meta">
                                        <Clock size={14} />
                                        <span>{course.duration}</span>
                                    </div>
                                    <div className="progress-bar">
                                        <div className="progress-fill" style={{ width: `${course.progress}%` }}></div>
                                    </div>
                                </div>
                                <button className="play-btn">
                                    <Play size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="card activity-card">
                    <div className="card-header">
                        <h3 className="card-title">Recent Activity</h3>
                        <Link to="/history" className="see-all-link">
                            See All <ChevronRight size={16} />
                        </Link>
                    </div>
                    <div className="activity-list">
                        {recentActivity.map((activity, index) => (
                            <div key={index} className="activity-item">
                                <div className={`activity-icon ${activity.type}`}>
                                    <activity.icon size={18} />
                                </div>
                                <div className="activity-info">
                                    <span className="activity-title">{activity.title}</span>
                                    <span className="activity-time">{activity.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Goals Progress */}
                <div className="card goals-card">
                    <div className="card-header">
                        <h3 className="card-title">Monthly Goals</h3>
                    </div>
                    <div className="goals-list">
                        <div className="goal-item">
                            <div className="goal-icon primary">
                                <Target size={18} />
                            </div>
                            <div className="goal-info">
                                <span className="goal-title">Complete 5 Courses</span>
                                <div className="goal-progress">
                                    <div className="progress-bar">
                                        <div className="progress-fill" style={{ width: '60%' }}></div>
                                    </div>
                                    <span>3/5</span>
                                </div>
                            </div>
                        </div>
                        <div className="goal-item">
                            <div className="goal-icon secondary">
                                <Zap size={18} />
                            </div>
                            <div className="goal-info">
                                <span className="goal-title">Earn ₹50,000</span>
                                <div className="goal-progress">
                                    <div className="progress-bar success">
                                        <div className="progress-fill" style={{ width: '90%' }}></div>
                                    </div>
                                    <span>₹45,200</span>
                                </div>
                            </div>
                        </div>
                        <div className="goal-item">
                            <div className="goal-icon accent">
                                <Award size={18} />
                            </div>
                            <div className="goal-info">
                                <span className="goal-title">Invest ₹20,000</span>
                                <div className="goal-progress">
                                    <div className="progress-bar">
                                        <div className="progress-fill" style={{ width: '50%' }}></div>
                                    </div>
                                    <span>₹10,000</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard
