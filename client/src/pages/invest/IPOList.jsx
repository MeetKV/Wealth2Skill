import { useState, useEffect } from 'react'
import api from '../../services/api'
import { Clock, TrendingUp, Calendar, AlertCircle } from 'lucide-react'
import './IPOList.css'

const IPOList = () => {
    const [listings, setListings] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchIPOs()
    }, [])

    const fetchIPOs = async () => {
        try {
            const response = await api.get('/invest/ipo-listings')
            if (response.data.success) {
                setListings(response.data.listings)
            }
        } catch (error) {
            console.error('Failed to fetch IPO listings:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleApply = async (ipo) => {
        const amount = prompt(`Enter investment amount for ${ipo.company_name}:`, ipo.lot_size * 300)
        if (!amount || parseFloat(amount) <= 0) return
        try {
            const response = await api.post('/invest/invest', {
                type: 'ipo',
                name: `${ipo.company_name} IPO`,
                amount: parseFloat(amount)
            })
            if (response.data.success) {
                alert(response.data.message)
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to apply for IPO')
        }
    }

    const activeIPOs = listings.filter(l => l.status === 'open' || l.status === 'upcoming')
    const closedIPOs = listings.filter(l => l.status === 'closed')

    if (loading) return <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>Loading IPO listings...</div>

    return (
        <div className="ipo-list-page">
            <div className="page-header">
                <div>
                    <h1>IPO Investments</h1>
                    <p>Invest in Initial Public Offerings of promising companies</p>
                </div>
            </div>

            {/* Active IPOs */}
            <section className="ipo-section">
                <h2>🔥 Open & Upcoming IPOs</h2>
                <div className="ipo-grid">
                    {activeIPOs.length === 0 ? (
                        <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8', gridColumn: '1 / -1' }}>
                            No active IPOs at the moment. Check back later.
                        </div>
                    ) : (
                        activeIPOs.map((ipo) => (
                            <div key={ipo.id} className={`ipo-card ${ipo.status}`}>
                                <div className="ipo-header">
                                    <div>
                                        <h3>{ipo.company_name}</h3>
                                    </div>
                                    <span className={`status-badge ${ipo.status}`}>
                                        {ipo.status === 'open' ? '🟢 Open' : '🟡 Upcoming'}
                                    </span>
                                </div>

                                <div className="ipo-details">
                                    <div className="detail-row"><span>Price Range</span><strong>{ipo.price_range}</strong></div>
                                    <div className="detail-row"><span>Lot Size</span><strong>{ipo.lot_size} shares</strong></div>
                                </div>

                                <div className="ipo-dates">
                                    <div className="date-item">
                                        <Calendar size={14} />
                                        <span>Open: {ipo.open_date ? new Date(ipo.open_date).toLocaleDateString() : 'TBA'}</span>
                                    </div>
                                    <div className="date-item">
                                        <Clock size={14} />
                                        <span>Close: {ipo.close_date ? new Date(ipo.close_date).toLocaleDateString() : 'TBA'}</span>
                                    </div>
                                </div>

                                {ipo.description && (
                                    <p style={{ color: '#94a3b8', fontSize: '0.85rem', margin: '0.5rem 0' }}>{ipo.description}</p>
                                )}

                                <button
                                    className={`btn ${ipo.status === 'open' ? 'btn-success' : 'btn-secondary'} w-full`}
                                    onClick={() => handleApply(ipo)}
                                >
                                    {ipo.status === 'open' ? 'Apply Now' : 'Set Reminder'}
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </section>

            {/* Closed IPOs */}
            {closedIPOs.length > 0 && (
                <section className="ipo-section">
                    <h2>📊 Recently Closed IPOs</h2>
                    <div className="listed-table-container">
                        <table className="listed-table">
                            <thead>
                                <tr>
                                    <th>Company</th>
                                    <th>Price Range</th>
                                    <th>Lot Size</th>
                                    <th>Close Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {closedIPOs.map((ipo) => (
                                    <tr key={ipo.id}>
                                        <td className="company-name">{ipo.company_name}</td>
                                        <td>{ipo.price_range}</td>
                                        <td>{ipo.lot_size}</td>
                                        <td className="text-muted">{ipo.close_date ? new Date(ipo.close_date).toLocaleDateString() : 'N/A'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            )}

            <div className="info-card">
                <AlertCircle size={20} />
                <div>
                    <strong>IPO Investment Guidelines</strong>
                    <p>IPO investments are subject to market risks. We recommend doing thorough research before investing.</p>
                </div>
            </div>
        </div>
    )
}

export default IPOList
