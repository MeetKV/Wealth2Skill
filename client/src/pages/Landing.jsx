import { Link } from 'react-router-dom'
import {
    TrendingUp,
    Shield,
    Zap,
    Users,
    ArrowRight,
    CheckCircle2,
    PlayCircle,
    Github,
    Twitter,
    Instagram,
    Linkedin,
    Mail
} from 'lucide-react'
import './Landing.css'

const Landing = () => {
    return (
        <div className="landing-page">
            <nav className="landing-nav">
                <div className="container nav-container">
                    <div className="logo">
                        <div className="logo-icon">
                            <TrendingUp size={24} />
                        </div>
                        <span className="logo-text">Wealth2Skill</span>
                    </div>
                    <div className="nav-links">
                        <Link to="/login" className="btn btn-ghost">Login</Link>
                        <Link to="/register" className="btn btn-primary">Get Started</Link>
                    </div>
                </div>
            </nav>

            <header className="hero-section">
                <div className="container hero-container">
                    <div className="hero-content">
                        <div className="hero-badge">
                            <span className="badge-dot"></span>
                            Now with AI-Powered Insights
                        </div>
                        <h1 className="hero-title">
                            Master Your Wealth <br />
                            <span className="text-gradient">Upgrade Your Skills</span>
                        </h1>
                        <p className="hero-subtitle">
                            The all-in-one platform to learn new skills, find freelance work,
                            manage your finances, and invest for the future.
                        </p>
                        <div className="hero-actions">
                            <Link to="/register" className="btn btn-primary btn-lg">
                                Start Your Journey <ArrowRight size={20} />
                            </Link>
                            <button className="btn btn-outline btn-lg">
                                <PlayCircle size={20} /> Watch Demo
                            </button>
                        </div>
                        <div className="hero-stats">
                            <div className="stat-item">
                                <span className="stat-value">10k+</span>
                                <span className="stat-label">Active Users</span>
                            </div>
                            <div className="divider"></div>
                            <div className="stat-item">
                                <span className="stat-value">₹5Cr+</span>
                                <span className="stat-label">Community Earnings</span>
                            </div>
                            <div className="divider"></div>
                            <div className="stat-item">
                                <span className="stat-value">500+</span>
                                <span className="stat-label">Courses</span>
                            </div>
                        </div>
                    </div>
                    <div className="hero-image">
                        <div className="image-card glass-effect">
                            <div className="card-header">
                                <div className="user-info">
                                    <div className="avatar">M</div>
                                    <div className="details">
                                        <span className="name">Meet Kathrotiya</span>
                                        <span className="status">Pro Member</span>
                                    </div>
                                </div>
                                <span className="growth positive">+24.5%</span>
                            </div>
                            <div className="card-body">
                                <div className="graph-placeholder">
                                    <div className="bar" style={{ height: '40%' }}></div>
                                    <div className="bar" style={{ height: '60%' }}></div>
                                    <div className="bar" style={{ height: '45%' }}></div>
                                    <div className="bar" style={{ height: '80%' }}></div>
                                    <div className="bar active" style={{ height: '95%' }}></div>
                                </div>
                            </div>
                        </div>
                        {/* Floating Elements */}
                        <div className="floating-card revenue">
                            <div className="icon-box success">
                                <Zap size={20} />
                            </div>
                            <div className="content">
                                <span>Revenue</span>
                                <strong>₹12,450</strong>
                            </div>
                        </div>
                        <div className="floating-card students">
                            <div className="icon-box primary">
                                <Users size={20} />
                            </div>
                            <div className="content">
                                <span>Students</span>
                                <strong>1,200+</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <section className="features-section">
                <div className="container">
                    <div className="section-header text-center">
                        <h2 className="section-title">Everything You Need To Grow</h2>
                        <p className="section-subtitle">
                            One ecosystem connecting education, employment, and financial growth.
                        </p>
                    </div>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon primary">
                                <TrendingUp size={32} />
                            </div>
                            <h3>Learn & Upskill</h3>
                            <p>Access premium courses in tech, finance, and creative skills. Master new tools and get certified.</p>
                            <ul className="feature-list">
                                <li><CheckCircle2 size={16} /> Interactive Video Lessons</li>
                                <li><CheckCircle2 size={16} /> Expert Mentorship</li>
                                <li><CheckCircle2 size={16} /> Real-world Projects</li>
                            </ul>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon secondary">
                                <Zap size={32} />
                            </div>
                            <h3>Earn Money</h3>
                            <p>Find freelance gigs, part-time jobs, and internships matching your newly acquired skills.</p>
                            <ul className="feature-list">
                                <li><CheckCircle2 size={16} /> Curated Job Board</li>
                                <li><CheckCircle2 size={16} /> Instant Payments</li>
                                <li><CheckCircle2 size={16} /> Portfolio Builder</li>
                            </ul>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon accent">
                                <Shield size={32} />
                            </div>
                            <h3>Smart Investing</h3>
                            <p>Grow your earnings with AI-driven investment advice, SIPs, and market insights.</p>
                            <ul className="feature-list">
                                <li><CheckCircle2 size={16} /> Robo-Advisory</li>
                                <li><CheckCircle2 size={16} /> Goal-based Savings</li>
                                <li><CheckCircle2 size={16} /> Secure Wallet</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="landing-footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-brand">
                            <div className="logo">
                                <div className="logo-icon">
                                    <TrendingUp size={20} />
                                </div>
                                <span className="logo-text">Wealth<span className="text-gradient">2Skill</span></span>
                            </div>
                            <p className="footer-description">
                                Empowering your financial and professional growth through skills, opportunities, and smart investing.
                            </p>
                            <div className="social-links">
                                <a href="#" className="social-link"><Github size={20} /></a>
                                <a href="#" className="social-link"><Twitter size={20} /></a>
                                <a href="#" className="social-link"><Instagram size={20} /></a>
                                <a href="#" className="social-link"><Linkedin size={20} /></a>
                            </div>
                        </div>

                        <div className="footer-links-group">
                            <h4>Platform</h4>
                            <Link to="/learn">Learn</Link>
                            <Link to="/earn">Earn</Link>
                            <Link to="/invest">Invest</Link>
                            <Link to="/wallet">Wallet</Link>
                        </div>

                        <div className="footer-links-group">
                            <h4>Support</h4>
                            <Link to="/help">Help Center</Link>
                            <Link to="/contact">Contact Us</Link>
                            <Link to="/terms">Terms of Service</Link>
                            <Link to="/privacy">Privacy Policy</Link>
                        </div>

                        <div className="footer-newsletter">
                            <h4>Stay Updated</h4>
                            <p>Get the latest tips on earning and investing.</p>
                            <div className="newsletter-form">
                                <div className="input-group">
                                    <Mail size={16} />
                                    <input type="email" placeholder="Enter your email" />
                                </div>
                                <button className="btn btn-primary">Subscribe</button>
                            </div>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; {new Date().getFullYear()} Wealth2Skill. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Landing
