const express = require('express')
const router = express.Router()
const investController = require('../controllers/investController')
const auth = require('../middleware/auth')

router.get('/portfolio', auth, investController.getPortfolio)
router.get('/sip-plans', auth, investController.getSIPPlans)
router.get('/ipo-listings', auth, investController.getIPOListings)
router.post('/invest', auth, investController.createInvestment)

module.exports = router
