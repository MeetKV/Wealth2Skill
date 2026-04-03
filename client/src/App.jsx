import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext.jsx'

// Layouts
import MainLayout from './components/layouts/MainLayout.jsx'
import AuthLayout from './components/layouts/AuthLayout.jsx'
import AdminLayout from './components/layouts/AdminLayout.jsx'

// Auth Pages
import Login from './pages/auth/Login.jsx'
import Register from './pages/auth/Register.jsx'
import OTPVerify from './pages/auth/OTPVerify.jsx'
import ForgotPassword from './pages/auth/ForgotPassword.jsx'

// 404
import NotFound from './pages/NotFound.jsx'

// Main Pages
import Dashboard from './pages/Dashboard.jsx'
import Profile from './pages/Profile.jsx'
import Landing from './pages/Landing.jsx'

// Learn Module
import Courses from './pages/learn/Courses.jsx'
import CourseDetail from './pages/learn/CourseDetail.jsx'
import LearningPaths from './pages/learn/LearningPaths.jsx'
import MyCourses from './pages/learn/MyCourses.jsx'

// Earn Module
import JobMarketplace from './pages/earn/JobMarketplace.jsx'
import JobDetail from './pages/earn/JobDetail.jsx'
import MyJobs from './pages/earn/MyJobs.jsx'
import PostJob from './pages/earn/PostJob.jsx'

// Wallet
import Wallet from './pages/wallet/Wallet.jsx'
import Transactions from './pages/wallet/Transactions.jsx'

// Invest Module
import Invest from './pages/invest/Invest.jsx'
import Portfolio from './pages/invest/Portfolio.jsx'
import SIPPlans from './pages/invest/SIPPlans.jsx'
import IPOList from './pages/invest/IPOList.jsx'

// History & Analytics
import History from './pages/History.jsx'
import Analytics from './pages/Analytics.jsx'

// AI Assistant
import AIAssistant from './pages/AIAssistant.jsx'

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import ManageUsers from './pages/admin/ManageUsers.jsx'
import ManageCourses from './pages/admin/ManageCourses.jsx'
import ManageJobs from './pages/admin/ManageJobs.jsx'
import {
    ManageWallets,
    ManageInvestments,
    ManageApprovals,
    ManagePayments,
    AdminAnalytics,
    AdminSettings
} from './pages/admin/AdminPlaceholders.jsx'

// Protected Route Component
const ProtectedRoute = ({ children, adminOnly = false }) => {
    const { user, loading } = useAuth()

    if (loading) {
        return <div className="loading-screen"><div className="spinner"></div></div>
    }

    if (!user) {
        return <Navigate to="/login" replace />
    }

    if (adminOnly && user.role !== 'admin') {
        return <Navigate to="/dashboard" replace />
    }

    return children
}

function App() {
    return (
        <Routes>
            {/* Auth Routes */}
            <Route element={<AuthLayout />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/verify-otp" element={<OTPVerify />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
            </Route>

            {/* Public Route */}
            <Route path="/" element={<Landing />} />

            {/* Main App Routes */}
            <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
                {/* <Route path="/" element={<Navigate to="/dashboard" replace />} /> Removed redirect */}
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/profile" element={<Profile />} />

                {/* Learn */}
                <Route path="/learn" element={<Courses />} />
                <Route path="/learn/course/:id" element={<CourseDetail />} />
                <Route path="/learn/paths" element={<LearningPaths />} />
                <Route path="/learn/my-courses" element={<MyCourses />} />

                {/* Earn */}
                <Route path="/earn" element={<JobMarketplace />} />
                <Route path="/earn/job/:id" element={<JobDetail />} />
                <Route path="/earn/my-jobs" element={<MyJobs />} />
                <Route path="/earn/post-job" element={<PostJob />} />

                {/* Wallet */}
                <Route path="/wallet" element={<Wallet />} />
                <Route path="/wallet/transactions" element={<Transactions />} />

                {/* Invest */}
                <Route path="/invest" element={<Invest />} />
                <Route path="/invest/portfolio" element={<Portfolio />} />
                <Route path="/invest/sip" element={<SIPPlans />} />
                <Route path="/invest/ipo" element={<IPOList />} />

                {/* History & Analytics */}
                <Route path="/history" element={<History />} />
                <Route path="/analytics" element={<Analytics />} />

                {/* AI Assistant */}
                <Route path="/ai-assistant" element={<AIAssistant />} />
            </Route>

            {/* Admin Routes */}
            <Route element={<ProtectedRoute adminOnly><AdminLayout /></ProtectedRoute>}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/users" element={<ManageUsers />} />
                <Route path="/admin/courses" element={<ManageCourses />} />
                <Route path="/admin/jobs" element={<ManageJobs />} />

                {/* Extended Admin Routes */}
                <Route path="/admin/wallets" element={<ManageWallets />} />
                <Route path="/admin/investments" element={<ManageInvestments />} />
                <Route path="/admin/approvals" element={<ManageApprovals />} />
                <Route path="/admin/payments" element={<ManagePayments />} />
                <Route path="/admin/analytics" element={<AdminAnalytics />} />
                <Route path="/admin/settings" element={<AdminSettings />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}

export default App
