const express = require('express')
const router = express.Router()
const courseController = require('../controllers/courseController')
const auth = require('../middleware/auth')
const optionalAuth = require('../middleware/optionalAuth')

// Public routes
router.get('/', courseController.getAllCourses)

// Protected routes
router.get('/my-courses', auth, courseController.getMyCourses) // Specific route before generic :id
router.get('/:id', optionalAuth, courseController.getCourseDetail) // optionalAuth to check enrollment for logged-in users
router.post('/:id/enroll', auth, courseController.enrollCourse)

module.exports = router
