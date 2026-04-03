import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'
import {
    TrendingUp,
    PieChart,
    ArrowRight,
    Target,
    Zap,
    Info
} from 'lucide-react'
import { Doughnut } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import './Invest.css'

ChartJS.register(ArcElement, Tooltip, Legend)

const Invest = () => {
    const [portfolio, setPortfolio] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchPortfolio()
    }, [])

    const fetchPortfolio = async () => {
        try {
            const response = await api.get('/invest/portfolio')
            if (response.data.success) {
                setPortfolio(response.data.portfolio)
            }
        } catch (error) {
            console.error('Failed to fetch portfolio:', error)
        } finally {
            setLoading(false)
        }
    }

    const portfolioSummary = portfolio || { totalInvested: 0, currentValue: 0, totalReturns: 0, returnsPercent: 0 }

    const investmentOptions = [
        {
            id: 1,
            title: 'SIP Investment Plans',
            description: 'Systematic Investment Plans for long-term wealth creation',
            icon: Target,
            stats: { avgReturns: '12-15%', minAmount: '₹500' },
            color: 'primary',
            link: '/invest/sip'
        },
        {
            id: 2,
            title: 'IPO Investments',
            description: 'Invest in Initial Public Offerings of promising companies',
            icon: Zap,
            stats: { activeIPOs: 'View All', type: 'Equity' },
            color: 'secondary',
            link: '/invest/ipo'
        }
    ]

    const investments = portfolio?.investments || []

    const portfolioData = {
        labels: investments.length > 0 ? investments.map(i => i.name) : ['No investments'],
        datasets: [{
            data: investments.length > 0 ? investments.map(i => parseFloat(i.current_value || i.amount)) : [1],
            backgroundColor: ['#6366f1', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'],
            borderWidth: 0
        }]
    }

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'right',
                labels: { color: '#94a3b8', usePointStyle: true, padding: 15 }
            }
        },
        cutout: '70%'
    }

    return (
        <div className="invest-page">
            <div className="invest-header">
                <div className="header-text">
                    <h1>Invest & Grow</h1>
                    <p>Grow your earnings with smart investment options</p>
                </div>
                <Link to="/invest/portfolio" className="btn btn-primary">
                    <PieChart size={18} />
                    View Portfolio
                </Link>
            </div>

            {/* Portfolio Summary */}
            <div className="portfolio-summary">
                <div className="summary-main">
                    <div className="summary-card invested">
                        <span className="label">Total Invested</span>
                        <span className="value">{loading ? '...' : `₹${portfolioSummary.totalInvested.toLocaleString()}`}</span>
                    </div>
                    <div className="summary-card current">
                        <span className="label">Current Value</span>
                        <span className="value">{loading ? '...' : `₹${portfolioSummary.currentValue.toLocaleString()}`}</span>
                    </div>
                    <div className="summary-card returns">
                        <span className="label">Total Returns</span>
                        <span className="value positive">
                            <TrendingUp size={20} />
                            {loading ? '...' : `₹${portfolioSummary.totalReturns.toLocaleString()} (${portfolioSummary.returnsPercent}%)`}
                        </span>
                    </div>
                </div>
                <div className="summary-chart">
                    <h3>Portfolio Distribution</h3>
                    <div className="chart-container">
                        <Doughnut data={portfolioData} options={chartOptions} />
                    </div>
                </div>
            </div>

            {/* Investment Options */}
            <section className="investment-options">
                <h2>Investment Options</h2>
                <div className="options-grid">
                    {investmentOptions.map((option) => (
                        <Link to={option.link} key={option.id} className={`option-card ${option.color}`}>
                            <div className="option-icon">
                                <option.icon size={28} />
                            </div>
                            <h3>{option.title}</h3>
                            <p>{option.description}</p>
                            <div className="option-stats">
                                {Object.entries(option.stats).map(([key, value]) => (
                                    <div key={key} className="stat">
                                        <span className="stat-value">{value}</span>
                                        <span className="stat-label">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="option-action">
                                Explore <ArrowRight size={16} />
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Active Investments */}
            <section className="recent-investments">
                <div className="section-header">
                    <h2>Your Active Investments</h2>
                    <Link to="/invest/portfolio" className="see-all-link">
                        See All <ArrowRight size={16} />
                    </Link>
                </div>
                <div className="investments-list">
                    {investments.length === 0 ? (
                        <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>
                            No investments yet. Start investing via SIP or IPO plans above.
                        </div>
                    ) : (
                        investments.slice(0, 3).map((inv) => (
                            <div key={inv.id} className="investment-item">
                                <div className="inv-info">
                                    <span className="inv-name">{inv.name}</span>
                                    <span className="inv-type">{inv.type}</span>
                                </div>
                                <div className="inv-amount">₹{parseFloat(inv.amount).toLocaleString()}</div>
                                <div className={`inv-returns ${parseFloat(inv.returns_percent) >= 0 ? 'positive' : 'negative'}`}>
                                    {parseFloat(inv.returns_percent) >= 0 ? '+' : ''}{inv.returns_percent}%
                                </div>
                                <span className={`inv-status ${inv.status}`}>{inv.status}</span>
                            </div>
                        ))
                    )}
                </div>
            </section>

            <div className="disclaimer-card">
                <Info size={20} />
                <p>
                    <strong>Investment Disclaimer:</strong> Investments are subject to market risks.
                    Past performance is not indicative of future returns.
                </p>
            </div>
        </div>
    )
}

export default Invest
