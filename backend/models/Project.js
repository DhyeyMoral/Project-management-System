import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a project title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide a project description']
  },
  techStack: {
    type: String,
    required: [true, 'Please provide the tech stack used']
  },
  githubLink: {
    type: String,
    required: [true, 'Please provide a GitHub repository link']
  },
  liveLink: {
    type: String,
    default: ''
  },
  projectType: {
    type: String,
    enum: ['mini', 'major'],
    required: [true, 'Please specify the project type']
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  adminRemark: {
    type: String,
    default: ''
  },
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

const Project = mongoose.model('Project', projectSchema)

export default Project
