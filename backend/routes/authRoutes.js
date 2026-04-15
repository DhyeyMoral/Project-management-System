import express from 'express'
import { registerStudent, loginStudent, loginAdmin } from '../controllers/authController.js'

const router = express.Router()

// Student routes
router.post('/register', registerStudent)
router.post('/login', loginStudent)

// Admin routes
router.post('/admin/login', loginAdmin)

export default router
