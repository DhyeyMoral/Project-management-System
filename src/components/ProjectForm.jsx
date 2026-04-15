import { useState } from 'react'
import { Loader2 } from 'lucide-react'

const ProjectForm = ({ initialData = {}, onSubmit, isLoading, buttonText = 'Submit Project' }) => {
  const [formData, setFormData] = useState({
    title: initialData.title || '',
    description: initialData.description || '',
    techStack: initialData.techStack || '',
    githubLink: initialData.githubLink || '',
    liveLink: initialData.liveLink || '',
    projectType: initialData.projectType || 'mini'
  })

  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}
    if (!formData.title.trim()) newErrors.title = 'Project title is required'
    if (!formData.description.trim()) newErrors.description = 'Description is required'
    if (!formData.techStack.trim()) newErrors.techStack = 'Tech stack is required'
    if (!formData.githubLink.trim()) newErrors.githubLink = 'GitHub link is required'
    else if (!/^https?:\/\/.+/.test(formData.githubLink)) newErrors.githubLink = 'Invalid URL format'
    if (formData.liveLink && !/^https?:\/\/.+/.test(formData.liveLink)) {
      newErrors.liveLink = 'Invalid URL format'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      onSubmit(formData)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-slate-700 mb-1">
          Project Title *
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition ${
            errors.title ? 'border-red-500' : 'border-slate-300'
          }`}
          placeholder="Enter project title"
        />
        {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title}</p>}
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-1">
          Description *
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition resize-none ${
            errors.description ? 'border-red-500' : 'border-slate-300'
          }`}
          placeholder="Describe your project..."
        />
        {errors.description && <p className="mt-1 text-sm text-red-500">{errors.description}</p>}
      </div>

      <div>
        <label htmlFor="techStack" className="block text-sm font-medium text-slate-700 mb-1">
          Tech Stack * <span className="text-slate-400 font-normal">(comma separated)</span>
        </label>
        <input
          type="text"
          id="techStack"
          name="techStack"
          value={formData.techStack}
          onChange={handleChange}
          className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition ${
            errors.techStack ? 'border-red-500' : 'border-slate-300'
          }`}
          placeholder="React, Node.js, MongoDB..."
        />
        {errors.techStack && <p className="mt-1 text-sm text-red-500">{errors.techStack}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="githubLink" className="block text-sm font-medium text-slate-700 mb-1">
            GitHub Repository Link *
          </label>
          <input
            type="url"
            id="githubLink"
            name="githubLink"
            value={formData.githubLink}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition ${
              errors.githubLink ? 'border-red-500' : 'border-slate-300'
            }`}
            placeholder="https://github.com/..."
          />
          {errors.githubLink && <p className="mt-1 text-sm text-red-500">{errors.githubLink}</p>}
        </div>

        <div>
          <label htmlFor="liveLink" className="block text-sm font-medium text-slate-700 mb-1">
            Live Demo Link <span className="text-slate-400 font-normal">(optional)</span>
          </label>
          <input
            type="url"
            id="liveLink"
            name="liveLink"
            value={formData.liveLink}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition ${
              errors.liveLink ? 'border-red-500' : 'border-slate-300'
            }`}
            placeholder="https://your-demo.com"
          />
          {errors.liveLink && <p className="mt-1 text-sm text-red-500">{errors.liveLink}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="projectType" className="block text-sm font-medium text-slate-700 mb-1">
          Project Type *
        </label>
        <select
          id="projectType"
          name="projectType"
          value={formData.projectType}
          onChange={handleChange}
          className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition bg-white"
        >
          <option value="mini">Mini Project</option>
          <option value="major">Major Project</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 bg-emerald-500 text-white rounded-lg font-medium hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
      >
        {isLoading ? (
          <>
            <Loader2 className="animate-spin h-5 w-5 mr-2" />
            Submitting...
          </>
        ) : (
          buttonText
        )}
      </button>
    </form>
  )
}

export default ProjectForm
