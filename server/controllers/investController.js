const db = require('../config/db')

// Get investment portfolio summary
exports.getPortfolio = async (req, res) => {
    try {
        const [investments] = await db.query(
            'SELECT * FROM investments WHERE user_id = ? ORDER BY started_at DESC',
            [req.user.id]
        )

        const totalInvested = investments.reduce((sum, inv) => sum + parseFloat(inv.amount), 0)
        const currentValue = investments.reduce((sum, inv) => sum + parseFloat(inv.current_value || inv.amount), 0)

        res.json({
            success: true,
            portfolio: {
                totalInvested,
                currentValue,
                totalReturns: currentValue - totalInvested,
                returnsPercent: totalInvested > 0 ? ((currentValue - totalInvested) / totalInvested * 100).toFixed(2) : 0,
                investments
            }
        })
    } catch (error) {
        console.error('Portfolio error:', error)
        res.json({
            success: true,
            portfolio: { totalInvested: 0, currentValue: 0, totalReturns: 0, returnsPercent: 0, investments: [] }
        })
    }
}

// Get SIP plans
exports.getSIPPlans = async (req, res) => {
    try {
        const [plans] = await db.query('SELECT * FROM sip_plans ORDER BY id')
        res.json({ success: true, plans })
    } catch (error) {
        console.error('SIP plans error:', error)
        res.json({ success: true, plans: [] })
    }
}

// Get IPO listings
exports.getIPOListings = async (req, res) => {
    try {
        const [listings] = await db.query('SELECT * FROM ipo_listings ORDER BY open_date DESC')
        res.json({ success: true, listings })
    } catch (error) {
        console.error('IPO listings error:', error)
        res.json({ success: true, listings: [] })
    }
}

// Create new investment (SIP or IPO subscription)
exports.createInvestment = async (req, res) => {
    try {
        const { type, name, amount } = req.body
        const parsedAmount = parseFloat(amount)

        if (!type || !name || !parsedAmount || parsedAmount <= 0) {
            return res.status(400).json({ success: false, message: 'Invalid investment details' })
        }

        // Simulate initial returns (small random gain)
        const initialReturn = parsedAmount * (1 + (Math.random() * 0.05 - 0.01))

        const [result] = await db.query(
            'INSERT INTO investments (user_id, type, name, amount, current_value, returns_percent) VALUES (?, ?, ?, ?, ?, ?)',
            [req.user.id, type, name, parsedAmount, initialReturn.toFixed(2), ((initialReturn / parsedAmount - 1) * 100).toFixed(2)]
        )

        res.status(201).json({
            success: true,
            message: `Investment of ₹${parsedAmount.toLocaleString()} in ${name} created successfully`,
            investmentId: result.insertId
        })
    } catch (error) {
        console.error('Create investment error:', error)
        res.status(500).json({ success: false, message: 'Failed to create investment' })
    }
}
