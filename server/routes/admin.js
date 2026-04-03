const express = require('express')
const router = express.Router()
const adminController = require('../controllers/adminController')
const adminAuth = require('../middleware/adminAuth')

// All routes require admin authentication
router.use(adminAuth)

// Dashboard stats
router.get('/stats', adminController.getStats)

// Users management
router.get('/users', adminController.getUsers)
router.post('/users', adminController.createUser)
router.put('/users/:id', adminController.updateUser)
router.delete('/users/:id', adminController.deleteUser)

// Courses management
router.get('/courses', adminController.getCourses)
router.post('/courses', adminController.createCourse)
router.put('/courses/:id', adminController.updateCourse)
router.delete('/courses/:id', adminController.deleteCourse)

// Jobs management
router.get('/jobs', adminController.getJobs)
router.put('/jobs/:id', adminController.updateJob)
router.delete('/jobs/:id', adminController.deleteJob)

module.exports = router
