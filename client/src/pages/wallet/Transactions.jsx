import { useState, useEffect } from 'react'
import api from '../../services/api'
import { ArrowUpRight, ArrowDownLeft, Search } from 'lucide-react'
import './Transactions.css'

const Transactions = () => {
    const [filter, setFilter] = useState('all')
    const [searchQuery, setSearchQuery] = useState('')
    const [transactions, setTransactions] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchTransactions()
    }, [])

    const fetchTransactions = async () => {
        try {
            const response = await api.get('/wallet/transactions')
            if (response.data.success) {
                setTransactions(response.data.transactions)
            }
        } catch (error) {
            console.error('Failed to fetch transactions:', error)
        } finally {
            setLoading(false)
        }
    }

    const filteredTransactions = transactions.filter(tx => {
        const matchesFilter = filter === 'all' || tx.type === filter
        const matchesSearch = tx.description.toLowerCase().includes(searchQuery.toLowerCase())
        return matchesFilter && matchesSearch
    })

    const totalCredits = transactions.filter(t => t.type === 'credit').reduce((sum, t) => sum + t.amount, 0)
    const totalDebits = transactions.filter(t => t.type === 'debit').reduce((sum, t) => sum + t.amount, 0)

    if (loading) return <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>Loading transactions...</div>

    return (
        <div className="transactions-page">
            <div className="page-header">
                <div>
                    <h1>Transaction History</h1>
                    <p>View all your wallet transactions</p>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="summary-cards">
                <div className="summary-card credit">
                    <div className="summary-icon">
                        <ArrowDownLeft size={24} />
                    </div>
                    <div className="summary-content">
                        <span className="summary-label">Total Income</span>
                        <span className="summary-value">₹{totalCredits.toLocaleString()}</span>
                    </div>
                </div>
                <div className="summary-card debit">
                    <div className="summary-icon">
                        <ArrowUpRight size={24} />
                    </div>
                    <div className="summary-content">
                        <span className="summary-label">Total Spent</span>
                        <span className="summary-value">₹{totalDebits.toLocaleString()}</span>
                    </div>
                </div>
                <div className="summary-card net">
                    <div className="summary-content">
                        <span className="summary-label">Net Balance</span>
                        <span className="summary-value positive">+₹{(totalCredits - totalDebits).toLocaleString()}</span>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="filters-bar">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search transactions..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="filter-tabs">
                    <button className={`filter-tab ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All</button>
                    <button className={`filter-tab ${filter === 'credit' ? 'active' : ''}`} onClick={() => setFilter('credit')}>Income</button>
                    <button className={`filter-tab ${filter === 'debit' ? 'active' : ''}`} onClick={() => setFilter('debit')}>Expenses</button>
                </div>
            </div>

            {/* Transactions Table */}
            <div className="transactions-table-container">
                {filteredTransactions.length === 0 ? (
                    <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>
                        No transactions found.
                    </div>
                ) : (
                    <table className="transactions-table">
                        <thead>
                            <tr>
                                <th>Transaction</th>
                                <th>Type</th>
                                <th>Date</th>
                                <th>Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransactions.map((tx) => (
                                <tr key={tx.id}>
                                    <td>
                                        <div className="tx-cell">
                                            <div className={`tx-icon ${tx.type}`}>
                                                {tx.type === 'credit' ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                                            </div>
                                            <span className="tx-description">{tx.description}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <span className="tx-category">{tx.reference_type || tx.type}</span>
                                    </td>
                                    <td>
                                        <span className="tx-date">{new Date(tx.created_at).toLocaleString()}</span>
                                    </td>
                                    <td>
                                        <span className={`tx-amount ${tx.type}`}>
                                            {tx.type === 'credit' ? '+' : '-'}₹{tx.amount.toLocaleString()}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}

export default Transactions
