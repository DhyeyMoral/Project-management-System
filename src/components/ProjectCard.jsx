import { Link } from 'react-router-dom'
import { ExternalLink, Github, Pencil, Trash2, Eye } from 'lucide-react'

const ProjectCard = ({ project, onDelete, isAdmin = false }) => {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    approved: 'bg-green-100 text-green-800 border-green-200',
    rejected: 'bg-red-100 text-red-800 border-red-200'
  }

  const typeColors = {
    mini: 'bg-blue-100 text-blue-800',
    major: 'bg-purple-100 text-purple-800'
  }

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden hover:shadow-lg transition">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1">{project.title}</h3>
            {isAdmin && project.studentId && (
              <p className="text-sm text-slate-500">
                By: {project.studentId.name} ({project.studentId.enrollmentNo})
              </p>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${typeColors[project.projectType]}`}>
              {project.projectType}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[project.status]}`}>
              {project.status}
            </span>
          </div>
        </div>

        <p className="text-slate-600 text-sm mb-4 line-clamp-2">{project.description}</p>

        <div className="mb-4">
          <p className="text-xs text-slate-500 mb-1">Tech Stack</p>
          <div className="flex flex-wrap gap-1">
            {project.techStack.split(',').map((tech, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs"
              >
                {tech.trim()}
              </span>
            ))}
          </div>
        </div>

        {project.adminRemark && (
          <div className="mb-4 p-3 bg-slate-50 rounded-lg">
            <p className="text-xs text-slate-500 mb-1">Admin Remarks</p>
            <p className="text-sm text-slate-700">{project.adminRemark}</p>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="flex items-center space-x-3">
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1 text-slate-600 hover:text-slate-900 transition"
              >
                <Github className="h-4 w-4" />
                <span className="text-xs">GitHub</span>
              </a>
            )}
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1 text-slate-600 hover:text-slate-900 transition"
              >
                <ExternalLink className="h-4 w-4" />
                <span className="text-xs">Live Demo</span>
              </a>
            )}
          </div>

          <div className="flex items-center space-x-2">
            {isAdmin ? (
              <Link
                to={`/admin/projects/${project._id}`}
                className="flex items-center space-x-1 px-3 py-1.5 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition text-sm"
              >
                <Eye className="h-4 w-4" />
                <span>Review</span>
              </Link>
            ) : (
              <>
                {project.status === 'pending' && (
                  <Link
                    to={`/edit-project/${project._id}`}
                    className="flex items-center space-x-1 px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition text-sm"
                  >
                    <Pencil className="h-4 w-4" />
                    <span>Edit</span>
                  </Link>
                )}
                <button
                  onClick={() => onDelete(project._id)}
                  className="flex items-center space-x-1 px-3 py-1.5 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition text-sm"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Delete</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
