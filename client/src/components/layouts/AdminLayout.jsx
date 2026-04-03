import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import {
    LayoutDashboard,
    Users,
    GraduationCap,
    Briefcase,
    Wallet,
    BarChart3,
    Settings,
    LogOut,
    Menu,
    X,
    TrendingUp,
    Bell,
    ChevronDown,
    FileCheck,
    CreditCard
} from 'lucide-react'
import './AdminLayout.css'

const AdminLayout = () => {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [profileDropdown, setProfileDropdown] = useState(false)

    const navItems = [
        { path: '/admin', icon: LayoutDashboard, label: 'Dashboard', exact: true },
        { path: '/admin/users', icon: Users, label: 'Users' },
        { path: '/admin/courses', icon: GraduationCap, label: 'Courses' },
        { path: '/admin/jobs', icon: Briefcase, label: 'Jobs' },
        { path: '/admin/wallets', icon: Wallet, label: 'Wallets' },
        { path: '/admin/investments', icon: TrendingUp, label: 'Investments' },
        { path: '/admin/approvals', icon: FileCheck, label: 'Approvals', badge: '5' },
        { path: '/admin/payments', icon: CreditCard, label: 'Payments' },
        { path: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
        { path: '/admin/settings', icon: Settings, label: 'Settings' },
    ]

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <div className="admin-layout">
            {/* Sidebar */}
            <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
                <div className="admin-sidebar-header">
                    <div className="admin-logo">
                        <div className="admin-logo-icon">
                            <TrendingUp size={24} />
                        </div>
                        <div className="admin-logo-text">
                            <span className="logo-main">Wealth2Skill</span>
                            <span className="logo-sub">Admin Panel</span>
                        </div>
                    </div>
                    <button className="admin-sidebar-close" onClick={() => setSidebarOpen(false)}>
                        <X size={20} />
                    </button>
                </div>

                <nav className="admin-sidebar-nav">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.exact}
                            className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
                            onClick={() => setSidebarOpen(false)}
                        >
                            <item.icon size={20} />
                            <span>{item.label}</span>
                            {item.badge && <span className="admin-nav-badge">{item.badge}</span>}
                        </NavLink>
                    ))}
                </nav>

                <div className="admin-sidebar-footer">
                    <NavLink to="/dashboard" className="back-to-app">
                        ← Back to App
                    </NavLink>
                </div>
            </aside>

            {/* Overlay */}
            {sidebarOpen && <div className="admin-sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

            {/* Main Content */}
            <div className="admin-main-content">
                {/* Header */}
                <header className="admin-header">
                    <div className="admin-header-left">
                        <button className="admin-menu-toggle" onClick={() => setSidebarOpen(true)}>
                            <Menu size={24} />
                        </button>
                        <h1 className="admin-page-title">Admin Dashboard</h1>
                    </div>

                    <div className="admin-header-right">
                        <button className="admin-header-btn">
                            <Bell size={20} />
                            <span className="notification-dot"></span>
                        </button>

                        <div className="admin-profile-dropdown-container">
                            <button
                                className="admin-profile-btn"
                                onClick={() => setProfileDropdown(!profileDropdown)}
                            >
                                <div className="admin-profile-avatar">
                                    {user?.name?.charAt(0) || 'A'}
                                </div>
                                <span className="admin-profile-name">{user?.name || 'Admin'}</span>
                                <ChevronDown size={16} />
                            </button>

                            {profileDropdown && (
                                <div className="admin-profile-dropdown">
                                    <button className="admin-dropdown-item logout" onClick={handleLogout}>
                                        <LogOut size={18} />
                                        <span>Logout</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="admin-page-content">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default AdminLayout
