import { useState, useEffect } from 'react'
import api from '../../services/api'
import { TrendingUp, TrendingDown, Filter } from 'lucide-react'
import { Doughnut } from 'react-chartjs-2'
import './Portfolio.css'

const Portfolio = () => {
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

    if (loading) return <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>Loading portfolio...</div>

    const holdings = portfolio?.investments || []
    const portfolioValue = {
        invested: portfolio?.totalInvested || 0,
        current: portfolio?.currentValue || 0,
        returns: portfolio?.totalReturns || 0,
        returnsPercent: portfolio?.returnsPercent || 0
    }

    const portfolioData = {
        labels: holdings.length > 0 ? holdings.map(h => h.name) : ['No holdings'],
        datasets: [{
            data: holdings.length > 0 ? holdings.map(h => parseFloat(h.current_value || h.amount)) : [1],
            backgroundColor: ['#6366f1', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'],
            borderWidth: 0
        }]
    }

    return (
        <div className="portfolio-page">
            <div className="page-header">
                <div>
                    <h1>My Portfolio</h1>
                    <p>Track your investment performance</p>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="portfolio-summary-grid">
                <div className="summary-card large">
                    <div className="summary-header">
                        <span className="label">Current Value</span>
                        <span className={`change ${parseFloat(portfolioValue.returnsPercent) >= 0 ? 'positive' : 'negative'}`}>
                            {parseFloat(portfolioValue.returnsPercent) >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                            {parseFloat(portfolioValue.returnsPercent) >= 0 ? '+' : ''}{portfolioValue.returnsPercent}%
                        </span>
                    </div>
                    <span className="value">₹{portfolioValue.current.toLocaleString()}</span>
                </div>
                <div className="summary-card">
                    <span className="label">Total Invested</span>
                    <span className="value">₹{portfolioValue.invested.toLocaleString()}</span>
                </div>
                <div className="summary-card">
                    <span className="label">Total Returns</span>
                    <span className={`value ${parseFloat(portfolioValue.returns) >= 0 ? 'positive' : 'negative'}`}>
                        {parseFloat(portfolioValue.returns) >= 0 ? '+' : ''}₹{portfolioValue.returns.toLocaleString()}
                    </span>
                </div>
            </div>

            {/* Allocation Chart */}
            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Allocation</h3>
                    <div className="chart-container doughnut">
                        <Doughnut
                            data={portfolioData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8', boxWidth: 12, padding: 10 } } },
                                cutout: '65%'
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* Holdings Table */}
            <div className="holdings-section">
                <div className="section-header">
                    <h2>Your Holdings</h2>
                </div>
                <div className="holdings-table-container">
                    {holdings.length === 0 ? (
                        <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>
                            No investments yet. Start investing to see your holdings here.
                        </div>
                    ) : (
                        <table className="holdings-table">
                            <thead>
                                <tr>
                                    <th>Investment</th>
                                    <th>Type</th>
                                    <th>Invested</th>
                                    <th>Current Value</th>
                                    <th>Returns</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {holdings.map(h => (
                                    <tr key={h.id}>
                                        <td className="holding-name">{h.name}</td>
                                        <td><span className="holding-type">{h.type}</span></td>
                                        <td>₹{parseFloat(h.amount).toLocaleString()}</td>
                                        <td className="current-value">₹{parseFloat(h.current_value || h.amount).toLocaleString()}</td>
                                        <td className={`returns ${parseFloat(h.returns_percent) >= 0 ? 'positive' : 'negative'}`}>
                                            {parseFloat(h.returns_percent) >= 0 ? '+' : ''}{h.returns_percent}%
                                        </td>
                                        <td><span className={`inv-status ${h.status}`}>{h.status}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Portfolio
