import { Outlet } from 'react-router-dom'
import { TrendingUp } from 'lucide-react'
import './AuthLayout.css'

const AuthLayout = () => {
    return (
        <div className="auth-layout">
            <div className="auth-background">
                <div className="auth-gradient-1"></div>
                <div className="auth-gradient-2"></div>
                <div className="auth-grid"></div>
            </div>

            <div className="auth-container">
                <div className="auth-brand">
                    <div className="auth-logo">
                        <div className="auth-logo-icon">
                            <TrendingUp size={32} />
                        </div>
                        <span className="auth-logo-text">
                            Wealth<span className="text-gradient">2Skill</span>
                        </span>
                    </div>
                    <p className="auth-tagline">Learn. Earn. Invest. Grow.</p>
                </div>

                <div className="auth-card">
                    <Outlet />
                </div>

                <div className="auth-footer">
                    <p>&copy; 2025 Wealth2Skill. All rights reserved.</p>
                </div>
            </div>
        </div>
    )
}

export default AuthLayout
