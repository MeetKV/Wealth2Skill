import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'
import {
    Wallet as WalletIcon,
    ArrowUpRight,
    ArrowDownLeft,
    CreditCard,
    TrendingUp,
    History,
    Plus,
    Send,
    ChevronRight,
    Eye,
    EyeOff,
    Loader2
} from 'lucide-react'
import './Wallet.css'

const Wallet = () => {
    const [showBalance, setShowBalance] = useState(true)
    const [balance, setBalance] = useState(0)
    const [transactions, setTransactions] = useState([])
    const [loading, setLoading] = useState(true)
    const [showAddModal, setShowAddModal] = useState(false)
    const [showSendModal, setShowSendModal] = useState(false)
    const [actionAmount, setActionAmount] = useState('')
    const [actionDesc, setActionDesc] = useState('')
    const [actionLoading, setActionLoading] = useState(false)

    useEffect(() => {
        fetchWalletData()
    }, [])

    const fetchWalletData = async () => {
        try {
            const [walletRes, txRes] = await Promise.all([
                api.get('/wallet'),
                api.get('/wallet/transactions')
            ])
            if (walletRes.data.success) {
                setBalance(walletRes.data.wallet.balance)
            }
            if (txRes.data.success) {
                setTransactions(txRes.data.transactions.slice(0, 5))
            }
        } catch (error) {
            console.error('Failed to fetch wallet data:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleAddMoney = async () => {
        if (!actionAmount || parseFloat(actionAmount) <= 0) return
        setActionLoading(true)
        try {
            const response = await api.post('/wallet/add', {
                amount: parseFloat(actionAmount),
                description: actionDesc || 'Added funds'
            })
            if (response.data.success) {
                setBalance(response.data.balance)
                setShowAddModal(false)
                setActionAmount('')
                setActionDesc('')
                fetchWalletData()
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to add funds')
        } finally {
            setActionLoading(false)
        }
    }

    const handleSendMoney = async () => {
        if (!actionAmount || parseFloat(actionAmount) <= 0) return
        setActionLoading(true)
        try {
            const response = await api.post('/wallet/send', {
                amount: parseFloat(actionAmount),
                description: actionDesc || 'Withdrawal'
            })
            if (response.data.success) {
                setBalance(response.data.balance)
                setShowSendModal(false)
                setActionAmount('')
                setActionDesc('')
                fetchWalletData()
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to send funds')
        } finally {
            setActionLoading(false)
        }
    }

    if (loading) return <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>Loading wallet...</div>

    return (
        <div className="wallet-page">
            {/* Balance Card */}
            <div className="balance-section">
                <div className="main-balance-card">
                    <div className="balance-header">
                        <div className="balance-title">
                            <WalletIcon size={24} />
                            <span>Total Balance</span>
                        </div>
                        <button
                            className="toggle-visibility"
                            onClick={() => setShowBalance(!showBalance)}
                        >
                            {showBalance ? <Eye size={20} /> : <EyeOff size={20} />}
                        </button>
                    </div>
                    <div className="balance-amount">
                        {showBalance ? `₹${balance.toLocaleString()}` : '₹••••••'}
                    </div>
                    <div className="wallet-actions">
                        <button className="wallet-action-btn add" onClick={() => setShowAddModal(true)}>
                            <Plus size={18} />
                            Add Money
                        </button>
                        <button className="wallet-action-btn send" onClick={() => setShowSendModal(true)}>
                            <Send size={18} />
                            Withdraw
                        </button>
                    </div>
                </div>
            </div>

            {/* Add Money Modal */}
            {showAddModal && (
                <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <h3>Add Money</h3>
                        <div className="modal-form">
                            <input type="number" placeholder="Amount (₹)" value={actionAmount} onChange={e => setActionAmount(e.target.value)} className="form-input" />
                            <input type="text" placeholder="Description (optional)" value={actionDesc} onChange={e => setActionDesc(e.target.value)} className="form-input" />
                            <div className="modal-actions">
                                <button className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
                                <button className="btn btn-primary" onClick={handleAddMoney} disabled={actionLoading}>
                                    {actionLoading ? <Loader2 size={16} className="spin" /> : 'Add Funds'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Send/Withdraw Modal */}
            {showSendModal && (
                <div className="modal-overlay" onClick={() => setShowSendModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <h3>Withdraw Funds</h3>
                        <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Available: ₹{balance.toLocaleString()}</p>
                        <div className="modal-form">
                            <input type="number" placeholder="Amount (₹)" value={actionAmount} onChange={e => setActionAmount(e.target.value)} className="form-input" />
                            <input type="text" placeholder="Description (optional)" value={actionDesc} onChange={e => setActionDesc(e.target.value)} className="form-input" />
                            <div className="modal-actions">
                                <button className="btn btn-secondary" onClick={() => setShowSendModal(false)}>Cancel</button>
                                <button className="btn btn-primary" onClick={handleSendMoney} disabled={actionLoading}>
                                    {actionLoading ? <Loader2 size={16} className="spin" /> : 'Withdraw'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Recent Transactions */}
            <div className="wallet-grid">
                <div className="card transactions-card">
                    <div className="card-header">
                        <h3 className="card-title">Recent Transactions</h3>
                        <Link to="/wallet/transactions" className="see-all-link">
                            See All <ChevronRight size={16} />
                        </Link>
                    </div>
                    <div className="transactions-list">
                        {transactions.length === 0 ? (
                            <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>
                                No transactions yet. Add money to get started.
                            </div>
                        ) : (
                            transactions.map((tx) => (
                                <div key={tx.id} className="transaction-item">
                                    <div className={`tx-icon ${tx.type}`}>
                                        {tx.type === 'credit' ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                                    </div>
                                    <div className="tx-info">
                                        <span className="tx-description">{tx.description}</span>
                                        <span className="tx-date">{new Date(tx.created_at).toLocaleDateString()}</span>
                                    </div>
                                    <span className={`tx-amount ${tx.type}`}>
                                        {tx.type === 'credit' ? '+' : '-'}₹{tx.amount.toLocaleString()}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            {/* Quick Links */}
            <div className="quick-links">
                <Link to="/wallet/transactions" className="quick-link">
                    <History size={20} />
                    <span>Transaction History</span>
                    <ChevronRight size={18} />
                </Link>
                <Link to="/invest" className="quick-link">
                    <TrendingUp size={20} />
                    <span>Invest Earnings</span>
                    <ChevronRight size={18} />
                </Link>
            </div>

            <style>{`
                .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.6); display: flex; align-items: center; justify-content: center; z-index: 1000; }
                .modal-content { background: #1e293b; border-radius: 16px; padding: 2rem; width: 90%; max-width: 400px; }
                .modal-content h3 { margin: 0 0 1rem; color: #e2e8f0; }
                .modal-form { display: flex; flex-direction: column; gap: 1rem; }
                .modal-actions { display: flex; gap: 1rem; justify-content: flex-end; }
                .spin { animation: spin 1s linear infinite; }
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
            `}</style>
        </div>
    )
}

export default Wallet
