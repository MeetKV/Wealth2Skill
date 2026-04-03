import { useState, useEffect } from 'react'
import api from '../../services/api'
import { TrendingUp, CheckCircle, Calculator, Loader2 } from 'lucide-react'
import './SIPPlans.css'

const SIPPlans = () => {
    const [sipPlans, setSipPlans] = useState([])
    const [loading, setLoading] = useState(true)
    const [investAmount, setInvestAmount] = useState(5000)
    const [investing, setInvesting] = useState(null)

    useEffect(() => {
        fetchSIPPlans()
    }, [])

    const fetchSIPPlans = async () => {
        try {
            const response = await api.get('/invest/sip-plans')
            if (response.data.success) {
                setSipPlans(response.data.plans)
            }
        } catch (error) {
            console.error('Failed to fetch SIP plans:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleStartSIP = async (plan) => {
        const amount = prompt(`Enter monthly SIP amount for ${plan.name} (min ₹${plan.min_amount}):`, plan.min_amount)
        if (!amount || parseFloat(amount) < plan.min_amount) {
            alert(`Minimum amount is ₹${plan.min_amount}`)
            return
        }
        setInvesting(plan.id)
        try {
            const response = await api.post('/invest/invest', {
                type: 'sip',
                name: plan.name,
                amount: parseFloat(amount)
            })
            if (response.data.success) {
                alert(response.data.message)
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to start SIP')
        } finally {
            setInvesting(null)
        }
    }

    const calculateReturns = (amount, rate, years) => {
        const monthlyRate = rate / 100 / 12
        const months = years * 12
        const futureValue = amount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate)
        return Math.round(futureValue)
    }

    const riskColors = { high: 'primary', moderate: 'secondary', low: 'success' }
    const riskIcons = { high: '📈', moderate: '⚖️', low: '🛡️' }

    if (loading) return <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>Loading SIP plans...</div>

    return (
        <div className="sip-plans-page">
            <div className="page-header">
                <div>
                    <h1>SIP Investment Plans</h1>
                    <p>Start systematic investing with as low as ₹500/month</p>
                </div>
            </div>

            {/* SIP Calculator */}
            <div className="sip-calculator">
                <div className="calc-header">
                    <Calculator size={24} />
                    <h2>SIP Calculator</h2>
                </div>
                <div className="calc-body">
                    <div className="calc-input">
                        <label>Monthly Investment</label>
                        <div className="amount-input">
                            <span>₹</span>
                            <input type="number" value={investAmount} onChange={(e) => setInvestAmount(Number(e.target.value))} min="500" step="500" />
                        </div>
                        <input type="range" min="500" max="50000" step="500" value={investAmount} onChange={(e) => setInvestAmount(Number(e.target.value))} className="range-slider" />
                    </div>
                    <div className="calc-results">
                        <div className="result-item">
                            <span className="label">5 Years (12% p.a.)</span>
                            <span className="value">₹{calculateReturns(investAmount, 12, 5).toLocaleString()}</span>
                        </div>
                        <div className="result-item">
                            <span className="label">10 Years (12% p.a.)</span>
                            <span className="value">₹{calculateReturns(investAmount, 12, 10).toLocaleString()}</span>
                        </div>
                        <div className="result-item highlight">
                            <span className="label">20 Years (12% p.a.)</span>
                            <span className="value">₹{calculateReturns(investAmount, 12, 20).toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* SIP Plans Grid */}
            <div className="plans-grid">
                {sipPlans.map((plan) => (
                    <div key={plan.id} className={`plan-card ${riskColors[plan.risk_level] || 'primary'}`}>
                        <div className="plan-header">
                            <span className="plan-icon">{riskIcons[plan.risk_level] || '📊'}</span>
                            <div className="plan-badges">
                                <span className={`risk-badge ${plan.risk_level}`}>{plan.risk_level} Risk</span>
                                <span className="category-badge">{plan.category}</span>
                            </div>
                        </div>
                        <h3>{plan.name}</h3>
                        <p className="plan-description">{plan.description}</p>
                        <div className="plan-stats">
                            <div className="stat">
                                <TrendingUp size={16} />
                                <span>{plan.expected_returns} returns</span>
                            </div>
                            <div className="stat">
                                <span>Min: ₹{plan.min_amount}/month</span>
                            </div>
                        </div>
                        <button
                            className="btn btn-primary w-full"
                            onClick={() => handleStartSIP(plan)}
                            disabled={investing === plan.id}
                        >
                            {investing === plan.id ? <Loader2 size={16} className="spin" /> : 'Start SIP'}
                        </button>
                    </div>
                ))}
            </div>

            <style>{`
                .spin { animation: spin 1s linear infinite; }
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
            `}</style>
        </div>
    )
}

export default SIPPlans
