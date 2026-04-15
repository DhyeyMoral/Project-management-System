import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { projectsAPI } from '../services/api'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import ProjectForm from '../components/ProjectForm'
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react'

const EditProject = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [fetchError, setFetchError] = useState('')

  useEffect(() => {
    fetchProject()
  }, [id])

  const fetchProject = async () => {
    try {
      const response = await projectsAPI.getProject(id)
      if (response.data.status !== 'pending') {
        navigate('/dashboard', { state: { error: 'Only pending projects can be edited' } })
        return
      }
      setProject(response.data)
    } catch (err) {
      setFetchError('Failed to fetch project details')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (formData) => {
    setIsSubmitting(true)
    setError('')

    try {
      await projectsAPI.updateProject(id, formData)
      navigate('/dashboard', { state: { message: 'Project updated successfully!' } })
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update project')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <Loader2 className="animate-spin h-8 w-8 text-emerald-500" />
        </div>
      </div>
    )
  }

  if (fetchError) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="flex items-center justify-center py-20 text-red-500">
          <AlertCircle className="h-5 w-5 mr-2" />
          {fetchError}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-4 md:p-8">
          <div className="max-w-2xl mx-auto">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-slate-600 hover:text-slate-900 mb-6 transition"
            >
              <ArrowLeft className="h-5 w-5 mr-1" />
              Back
            </button>

            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900">Edit Project</h1>
                <p className="text-slate-600 mt-1">Update your project details</p>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                  {error}
                </div>
              )}

              {project && (
                <ProjectForm
                  initialData={project}
                  onSubmit={handleSubmit}
                  isLoading={isSubmitting}
                  buttonText="Update Project"
                />
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default EditProject
