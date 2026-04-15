import Project from '../models/Project.js'

// @desc    Get all projects for logged-in student
// @route   GET /api/projects
// @access  Private (Student)
export const getMyProjects = async (req, res) => {
  try {
    const projects = await Project.find({ studentId: req.user._id }).sort({ createdAt: -1 })
    res.json(projects)
  } catch (error) {
    console.error('Get projects error:', error)
    res.status(500).json({ message: 'Server error fetching projects' })
  }
}

// @desc    Get single project by ID
// @route   GET /api/projects/:id
// @access  Private
export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate('studentId', 'name email enrollmentNo')
    
    if (!project) {
      return res.status(404).json({ message: 'Project not found' })
    }

    // Students can only view their own projects
    if (req.user.role === 'student' && project.studentId._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to view this project' })
    }

    res.json(project)
  } catch (error) {
    console.error('Get project error:', error)
    res.status(500).json({ message: 'Server error fetching project' })
  }
}

// @desc    Create a new project
// @route   POST /api/projects
// @access  Private (Student)
export const createProject = async (req, res) => {
  try {
    const { title, description, techStack, githubLink, liveLink, projectType } = req.body

    const project = await Project.create({
      title,
      description,
      techStack,
      githubLink,
      liveLink,
      projectType,
      studentId: req.user._id
    })

    res.status(201).json(project)
  } catch (error) {
    console.error('Create project error:', error)
    res.status(500).json({ message: 'Server error creating project' })
  }
}

// @desc    Update a project
// @route   PUT /api/projects/:id
// @access  Private (Student - own project only, pending status)
export const updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)

    if (!project) {
      return res.status(404).json({ message: 'Project not found' })
    }

    // Check ownership
    if (project.studentId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this project' })
    }

    // Only allow updates if status is pending
    if (project.status !== 'pending') {
      return res.status(400).json({ message: 'Cannot edit project that has been reviewed' })
    }

    const { title, description, techStack, githubLink, liveLink, projectType } = req.body

    project.title = title || project.title
    project.description = description || project.description
    project.techStack = techStack || project.techStack
    project.githubLink = githubLink || project.githubLink
    project.liveLink = liveLink !== undefined ? liveLink : project.liveLink
    project.projectType = projectType || project.projectType

    const updatedProject = await project.save()
    res.json(updatedProject)
  } catch (error) {
    console.error('Update project error:', error)
    res.status(500).json({ message: 'Server error updating project' })
  }
}

// @desc    Delete a project
// @route   DELETE /api/projects/:id
// @access  Private (Student - own project only)
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)

    if (!project) {
      return res.status(404).json({ message: 'Project not found' })
    }

    // Check ownership
    if (project.studentId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this project' })
    }

    await project.deleteOne()
    res.json({ message: 'Project deleted successfully' })
  } catch (error) {
    console.error('Delete project error:', error)
    res.status(500).json({ message: 'Server error deleting project' })
  }
}
