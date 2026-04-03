const express = require('express')
const router = express.Router()
const walletController = require('../controllers/walletController')
const auth = require('../middleware/auth')

// All wallet routes require authentication
router.get('/', auth, walletController.getWallet)
router.post('/add', auth, walletController.addFunds)
router.post('/send', auth, walletController.sendFunds)
router.get('/transactions', auth, walletController.getTransactions)

module.exports = router
