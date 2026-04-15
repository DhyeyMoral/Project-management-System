import Project from '../models/Project.js'
import User from '../models/User.js'

// @desc    Get all projects (admin)
// @route   GET /api/admin/projects
// @access  Private (Admin)
export const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find()
      .populate('studentId', 'name email enrollmentNo')
      .sort({ createdAt: -1 })
    res.json(projects)
  } catch (error) {
    console.error('Get all projects error:', error)
    res.status(500).json({ message: 'Server error fetching projects' })
  }
}

// @desc    Get dashboard stats (admin)
// @route   GET /api/admin/stats
// @access  Private (Admin)
export const getStats = async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' })
    const totalProjects = await Project.countDocuments()
    const pendingProjects = await Project.countDocuments({ status: 'pending' })
    const approvedProjects = await Project.countDocuments({ status: 'approved' })
    const rejectedProjects = await Project.countDocuments({ status: 'rejected' })

    res.json({
      totalStudents,
      totalProjects,
      pendingProjects,
      approvedProjects,
      rejectedProjects
    })
  } catch (error) {
    console.error('Get stats error:', error)
    res.status(500).json({ message: 'Server error fetching stats' })
  }
}

// @desc    Update project status (approve/reject)
// @route   PUT /api/admin/projects/:id/status
// @access  Private (Admin)
export const updateProjectStatus = async (req, res) => {
  try {
    const { status, adminRemark } = req.body

    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status. Must be approved or rejected.' })
    }

    const project = await Project.findById(req.params.id)

    if (!project) {
      return res.status(404).json({ message: 'Project not found' })
    }

    project.status = status
    project.adminRemark = adminRemark || ''

    const updatedProject = await project.save()
    
    res.json({
      message: `Project ${status} successfully`,
      project: updatedProject
    })
  } catch (error) {
    console.error('Update status error:', error)
    res.status(500).json({ message: 'Server error updating project status' })
  }
}
