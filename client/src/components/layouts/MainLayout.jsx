import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import {
    LayoutDashboard,
    GraduationCap,
    Briefcase,
    Wallet,
    TrendingUp,
    History,
    BarChart3,
    Bot,
    Settings,
    LogOut,
    Menu,
    X,
    User,
    Bell,
    Search,
    ChevronDown,
    Shield
} from 'lucide-react'
import './MainLayout.css'

const MainLayout = () => {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [profileDropdown, setProfileDropdown] = useState(false)

    const navItems = [
        { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/learn', icon: GraduationCap, label: 'Learn', badge: 'NEW' },
        { path: '/earn', icon: Briefcase, label: 'Earn' },
        { path: '/wallet', icon: Wallet, label: 'Wallet' },
        { path: '/invest', icon: TrendingUp, label: 'Invest' },
        { path: '/history', icon: History, label: 'History' },
        { path: '/analytics', icon: BarChart3, label: 'Analytics' },
        { path: '/ai-assistant', icon: Bot, label: 'AI Assistant', badge: 'AI' },
    ]

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <div className="main-layout">
            {/* Sidebar */}
            <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <div className="logo">
                        <div className="logo-icon">
                            <TrendingUp size={24} />
                        </div>
                        <span className="logo-text">Wealth<span className="text-gradient">2Skill</span></span>
                    </div>
                    <button className="sidebar-close" onClick={() => setSidebarOpen(false)}>
                        <X size={20} />
                    </button>
                </div>

                <nav className="sidebar-nav">
                    <div className="nav-section">
                        <span className="nav-section-title">Main Menu</span>
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                                onClick={() => setSidebarOpen(false)}
                            >
                                <item.icon size={20} />
                                <span>{item.label}</span>
                                {item.badge && (
                                    <span className={`nav-badge ${item.badge === 'AI' ? 'ai' : ''}`}>
                                        {item.badge}
                                    </span>
                                )}
                            </NavLink>
                        ))}
                    </div>

                    {user?.role === 'admin' && (
                        <div className="nav-section">
                            <span className="nav-section-title">Admin</span>
                            <NavLink to="/admin" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                                <Shield size={20} />
                                <span>Admin Panel</span>
                            </NavLink>
                        </div>
                    )}
                </nav>

                <div className="sidebar-footer">
                    <div className="user-card">
                        <div className="user-avatar">
                            {user?.name?.charAt(0) || 'U'}
                        </div>
                        <div className="user-info">
                            <span className="user-name">{user?.name || 'User'}</span>
                            <span className="user-role">{user?.role || 'Member'}</span>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Overlay */}
            {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

            {/* Main Content */}
            <div className="main-content">
                {/* Header */}
                <header className="header">
                    <div className="header-left">
                        <button className="menu-toggle" onClick={() => setSidebarOpen(true)}>
                            <Menu size={24} />
                        </button>
                        <div className="search-box">
                            <Search size={18} />
                            <input type="text" placeholder="Search..." />
                        </div>
                    </div>

                    <div className="header-right">
                        <button className="header-btn notification-btn">
                            <Bell size={20} />
                            <span className="notification-dot"></span>
                        </button>

                        <div className="profile-dropdown-container">
                            <button
                                className="profile-btn"
                                onClick={() => setProfileDropdown(!profileDropdown)}
                            >
                                <span className="profile-name">{user?.name || 'User'}</span>
                                <ChevronDown size={16} />
                            </button>

                            {profileDropdown && (
                                <div className="profile-dropdown">
                                    <NavLink to="/profile" className="dropdown-item" onClick={() => setProfileDropdown(false)}>
                                        <User size={18} />
                                        <span>My Profile</span>
                                    </NavLink>
                                    <NavLink to="/settings" className="dropdown-item" onClick={() => setProfileDropdown(false)}>
                                        <Settings size={18} />
                                        <span>Settings</span>
                                    </NavLink>
                                    <div className="dropdown-divider"></div>
                                    <button className="dropdown-item logout" onClick={handleLogout}>
                                        <LogOut size={18} />
                                        <span>Logout</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="page-content">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default MainLayout
