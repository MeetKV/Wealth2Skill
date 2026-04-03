const jwt = require('jsonwebtoken')

// Optional auth middleware - populates req.user if token present, but doesn't block
const optionalAuth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization

        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.split(' ')[1]
            const decoded = jwt.verify(token, process.env.JWT_SECRET)
            req.user = decoded
        }
    } catch (error) {
        // Token invalid/expired - just proceed without user context
        req.user = null
    }
    next()
}

module.exports = optionalAuth
