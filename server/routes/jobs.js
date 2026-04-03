const express = require('express')
const router = express.Router()
const jobController = require('../controllers/jobController')
const auth = require('../middleware/auth')
const optionalAuth = require('../middleware/optionalAuth')

// Public routes
router.get('/', jobController.getAllJobs)

// Protected routes
router.get('/my-jobs', auth, jobController.getMyJobs) // Before :id
router.get('/:id', optionalAuth, jobController.getJobDetail) // optionalAuth to check application status for logged-in users
router.post('/:id/apply', auth, jobController.applyJob)
router.post('/', auth, jobController.createJob)

module.exports = router
