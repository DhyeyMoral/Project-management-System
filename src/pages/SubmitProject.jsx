import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { projectsAPI } from '../services/api'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import ProjectForm from '../components/ProjectForm'
import { ArrowLeft } from 'lucide-react'

const SubmitProject = () => {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (formData) => {
    setIsLoading(true)
    setError('')

    try {
      await projectsAPI.createProject(formData)
      navigate('/dashboard', { state: { message: 'Project submitted successfully!' } })
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit project')
    } finally {
      setIsLoading(false)
    }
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
                <h1 className="text-2xl font-bold text-slate-900">Submit New Project</h1>
                <p className="text-slate-600 mt-1">Fill in the details of your academic project</p>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <ProjectForm
                onSubmit={handleSubmit}
                isLoading={isLoading}
                buttonText="Submit Project"
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default SubmitProject
