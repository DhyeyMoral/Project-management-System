import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { FolderKanban, Users, CheckCircle, Clock, ArrowRight } from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: FolderKanban,
      title: 'Submit Projects',
      description: 'Students can easily submit their academic projects with all necessary details and documentation.'
    },
    {
      icon: Clock,
      title: 'Track Status',
      description: 'Monitor the approval status of your projects in real-time from your personalized dashboard.'
    },
    {
      icon: CheckCircle,
      title: 'Admin Review',
      description: 'Administrators can review, approve, or reject projects with detailed feedback and remarks.'
    },
    {
      icon: Users,
      title: 'Role-Based Access',
      description: 'Separate interfaces for students and administrators ensuring secure and organized workflow.'
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Student Project{' '}
              <span className="text-emerald-400">Management System</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 text-pretty">
              A comprehensive platform for students to submit their academic projects 
              and for administrators to review and manage them efficiently.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/register"
                className="w-full sm:w-auto px-8 py-3 bg-emerald-500 text-white rounded-lg font-semibold hover:bg-emerald-600 transition flex items-center justify-center space-x-2"
              >
                <span>Get Started</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/login"
                className="w-full sm:w-auto px-8 py-3 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-600 transition"
              >
                Student Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Features
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Everything you need to manage academic projects effectively
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-md border border-slate-100 hover:shadow-lg transition"
                >
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 text-sm">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-emerald-500 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to submit your project?
          </h2>
          <p className="text-emerald-100 mb-8 max-w-2xl mx-auto">
            Join our platform and start managing your academic projects today.
          </p>
          <Link
            to="/register"
            className="inline-block px-8 py-3 bg-white text-emerald-600 rounded-lg font-semibold hover:bg-slate-100 transition"
          >
            Create Account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">
            Student Project Management System - Built with MERN Stack
          </p>
        </div>
      </footer>
    </div>
  )
}

export default Home
