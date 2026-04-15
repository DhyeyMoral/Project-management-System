import express from 'express'
import { 
  getMyProjects, 
  getProjectById, 
  createProject, 
  updateProject, 
  deleteProject 
} from '../controllers/projectController.js'
import { protect } from '../middleware/authMiddleware.js'
import { isStudent } from '../middleware/roleMiddleware.js'

const router = express.Router()

// All routes require authentication
router.use(protect)

// Student project routes
router.route('/')
  .get(isStudent, getMyProjects)
  .post(isStudent, createProject)

router.route('/:id')
  .get(getProjectById)
  .put(isStudent, updateProject)
  .delete(isStudent, deleteProject)

export default router
