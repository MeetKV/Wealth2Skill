const db = require('../config/db')

// Ensure user has a wallet (auto-create if not)
const ensureWallet = async (userId) => {
    const [rows] = await db.query('SELECT * FROM wallets WHERE user_id = ?', [userId])
    if (rows.length === 0) {
        await db.query('INSERT INTO wallets (user_id, balance) VALUES (?, 0)', [userId])
        const [newWallet] = await db.query('SELECT * FROM wallets WHERE user_id = ?', [userId])
        return newWallet[0]
    }
    return rows[0]
}

// Get wallet balance
exports.getWallet = async (req, res) => {
    try {
        const wallet = await ensureWallet(req.user.id)
        res.json({
            success: true,
            wallet: {
                balance: parseFloat(wallet.balance),
                created_at: wallet.created_at
            }
        })
    } catch (error) {
        console.error('Get wallet error:', error)
        res.status(500).json({ success: false, message: 'Failed to get wallet' })
    }
}

// Add funds to wallet
exports.addFunds = async (req, res) => {
    try {
        const { amount, description } = req.body
        const parsedAmount = parseFloat(amount)

        if (!parsedAmount || parsedAmount <= 0) {
            return res.status(400).json({ success: false, message: 'Invalid amount' })
        }

        const wallet = await ensureWallet(req.user.id)

        // Update balance
        await db.query(
            'UPDATE wallets SET balance = balance + ? WHERE user_id = ?',
            [parsedAmount, req.user.id]
        )

        // Record transaction
        await db.query(
            'INSERT INTO transactions (user_id, type, amount, description, reference_type) VALUES (?, ?, ?, ?, ?)',
            [req.user.id, 'credit', parsedAmount, description || 'Added funds', 'deposit']
        )

        const updatedWallet = await ensureWallet(req.user.id)

        res.json({
            success: true,
            message: `₹${parsedAmount.toLocaleString()} added successfully`,
            balance: parseFloat(updatedWallet.balance)
        })
    } catch (error) {
        console.error('Add funds error:', error)
        res.status(500).json({ success: false, message: 'Failed to add funds' })
    }
}

// Withdraw / send funds
exports.sendFunds = async (req, res) => {
    try {
        const { amount, description } = req.body
        const parsedAmount = parseFloat(amount)

        if (!parsedAmount || parsedAmount <= 0) {
            return res.status(400).json({ success: false, message: 'Invalid amount' })
        }

        const wallet = await ensureWallet(req.user.id)

        if (parseFloat(wallet.balance) < parsedAmount) {
            return res.status(400).json({ success: false, message: 'Insufficient balance' })
        }

        // Update balance
        await db.query(
            'UPDATE wallets SET balance = balance - ? WHERE user_id = ?',
            [parsedAmount, req.user.id]
        )

        // Record transaction
        await db.query(
            'INSERT INTO transactions (user_id, type, amount, description, reference_type) VALUES (?, ?, ?, ?, ?)',
            [req.user.id, 'debit', parsedAmount, description || 'Withdrawal', 'withdrawal']
        )

        const updatedWallet = await ensureWallet(req.user.id)

        res.json({
            success: true,
            message: `₹${parsedAmount.toLocaleString()} sent successfully`,
            balance: parseFloat(updatedWallet.balance)
        })
    } catch (error) {
        console.error('Send funds error:', error)
        res.status(500).json({ success: false, message: 'Failed to send funds' })
    }
}

// Get transaction history
exports.getTransactions = async (req, res) => {
    try {
        const [transactions] = await db.query(
            'SELECT * FROM transactions WHERE user_id = ? ORDER BY created_at DESC LIMIT 50',
            [req.user.id]
        )

        res.json({
            success: true,
            transactions: transactions.map(t => ({
                ...t,
                amount: parseFloat(t.amount)
            }))
        })
    } catch (error) {
        console.error('Get transactions error:', error)
        res.status(500).json({ success: false, message: 'Failed to get transactions' })
    }
}
