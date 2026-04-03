import React, { useState, useEffect } from 'react'
import api from '../../services/api'
import { 
    Users, 
    GraduationCap, 
    Briefcase, 
    DollarSign, 
    TrendingUp, 
    ArrowUpRight, 
    ArrowDownRight 
} from 'lucide-react'
import './AdminDashboard.css'

const AdminDashboard = () => {
    const [statsData, setStatsData] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchStats()
    }, [])

    const fetchStats = async () => {
        try {
            const response = await api.get('/admin/stats')
            if (response.data.success) {
                setStatsData(response.data.stats)
            }
        } catch (error) {
            console.error('Failed to fetch admin stats:', error)
        } finally {
            setLoading(false)
        }
    }

    const stats = [
        { 
            label: 'Total Users', 
            value: statsData?.totalUsers?.toLocaleString() || '0', 
            change: `+${statsData?.recentUsers || 0} this week`, 
            isPositive: true, 
            icon: Users,
            color: 'blue'
        },
        { 
            label: 'Active Courses', 
            value: statsData?.totalCourses?.toLocaleString() || '0', 
            change: `${statsData?.totalEnrollments || 0} enrollments`, 
            isPositive: true, 
            icon: GraduationCap,
            color: 'purple'
        },
        { 
            label: 'Jobs Posted', 
            value: statsData?.totalJobs?.toLocaleString() || '0', 
            change: `${statsData?.totalApplications || 0} applications`, 
            isPositive: true, 
            icon: Briefcase,
            color: 'orange'
        },
        { 
            label: 'Total Enrollments', 
            value: statsData?.totalEnrollments?.toLocaleString() || '0', 
            change: 'All time', 
            isPositive: true, 
            icon: DollarSign,
            color: 'green'
        }
    ]

    return (
        <div className="admin-dashboard">
            <div className="admin-dashboard-stats">
                {stats.map((stat, index) => (
                    <div key={index} className="admin-stat-card">
                        <div className={`admin-stat-icon ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                        <div className="admin-stat-info">
                            <span className="admin-stat-label">{stat.label}</span>
                            <div className="admin-stat-value-group">
                                <h3 className="admin-stat-value">{loading ? '...' : stat.value}</h3>
                                <div className={`admin-stat-change ${stat.isPositive ? 'positive' : 'negative'}`}>
                                    {stat.isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                    <span>{stat.change}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="admin-dashboard-grid">
                <div className="admin-card revenue-chart-card">
                    <div className="admin-card-header">
                        <h2>Platform Overview</h2>
                    </div>
                    <div className="admin-card-body">
                        <div className="chart-placeholder">
                            <TrendingUp size={48} className="chart-icon" />
                            <p>Platform data is now loaded from the database</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AdminDashboard
