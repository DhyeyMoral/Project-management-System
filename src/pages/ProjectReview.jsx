import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { adminAPI, projectsAPI } from '../services/api'
import Navbar from '../components/Navbar'
import { ArrowLeft, Loader2, AlertCircle, Github, ExternalLink, CheckCircle, XCircle } from 'lucide-react'

const ProjectReview = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [remark, setRemark] = useState('')

  useEffect(() => {
    fetchProject()
  }, [id])

  const fetchProject = async () => {
    try {
      const response = await projectsAPI.getProject(id)
      setProject(response.data)
      setRemark(response.data.adminRemark || '')
    } catch (err) {
      setError('Failed to fetch project details')
    } finally {
      setIsLoading(false)
    }
  }

  const handleStatusUpdate = async (status) => {
    setIsSubmitting(true)
    try {
      await adminAPI.updateProjectStatus(id, { status, adminRemark: remark })
      navigate('/admin/dashboard', { state: { message: `Project ${status} successfully!` } })
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status')
    } finally {
      setIsSubmitting(false)
    }
  }

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    approved: 'bg-green-100 text-green-800 border-green-200',
    rejected: 'bg-red-100 text-red-800 border-red-200'
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <Loader2 className="animate-spin h-8 w-8 text-emerald-500" />
        </div>
      </div>
    )
  }

  if (error && !project) {
    return (
      <div className="min-h-screen bg-slate-900">
        <Navbar />
        <div className="flex items-center justify-center py-20 text-red-400">
          <AlertCircle className="h-5 w-5 mr-2" />
          {error}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      <main className="max-w-4xl mx-auto p-4 md:p-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-slate-400 hover:text-white mb-6 transition"
        >
          <ArrowLeft className="h-5 w-5 mr-1" />
          Back to Dashboard
        </button>

        <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
          {/* Header */}
          <div className="p-6 border-b border-slate-700">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-white">{project.title}</h1>
                {project.studentId && (
                  <p className="text-slate-400 mt-1">
                    Submitted by: {project.studentId.name} ({project.studentId.enrollmentNo})
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-4 py-1.5 rounded-full text-sm font-medium border ${statusColors[project.status]}`}>
                  {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                </span>
                <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-slate-700 text-slate-300">
                  {project.projectType}
                </span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {error && (
              <div className="p-4 bg-red-500/20 border border-red-500/50 text-red-400 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div>
              <h3 className="text-sm font-medium text-slate-400 mb-2">Description</h3>
              <p className="text-white">{project.description}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-slate-400 mb-2">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.split(',').map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-slate-700 text-slate-300 rounded-full text-sm"
                  >
                    {tech.trim()}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition"
                >
                  <Github className="h-5 w-5" />
                  View on GitHub
                </a>
              )}
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition"
                >
                  <ExternalLink className="h-5 w-5" />
                  Live Demo
                </a>
              )}
            </div>

            {/* Admin Actions */}
            <div className="pt-6 border-t border-slate-700">
              <h3 className="text-sm font-medium text-slate-400 mb-2">Admin Remarks</h3>
              <textarea
                value={remark}
                onChange={(e) => setRemark(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition resize-none"
                placeholder="Add remarks for the student (optional)"
              />

              <div className="flex flex-col sm:flex-row gap-3 mt-4">
                <button
                  onClick={() => handleStatusUpdate('approved')}
                  disabled={isSubmitting || project.status === 'approved'}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-slate-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <Loader2 className="animate-spin h-5 w-5" />
                  ) : (
                    <>
                      <CheckCircle className="h-5 w-5" />
                      Approve Project
                    </>
                  )}
                </button>
                <button
                  onClick={() => handleStatusUpdate('rejected')}
                  disabled={isSubmitting || project.status === 'rejected'}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-slate-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <Loader2 className="animate-spin h-5 w-5" />
                  ) : (
                    <>
                      <XCircle className="h-5 w-5" />
                      Reject Project
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default ProjectReview
