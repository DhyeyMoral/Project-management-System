import express from 'express'
import { getAllProjects, getStats, updateProjectStatus } from '../controllers/adminController.js'
import { protect } from '../middleware/authMiddleware.js'
import { isAdmin } from '../middleware/roleMiddleware.js'

const router = express.Router()

// All admin routes require authentication and admin role
router.use(protect)
router.use(isAdmin)

router.get('/projects', getAllProjects)
router.get('/stats', getStats)
router.put('/projects/:id/status', updateProjectStatus)

export default router
