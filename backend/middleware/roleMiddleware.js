// Check if user is a student
export const isStudent = (req, res, next) => {
  if (req.user && req.user.role === 'student') {
    next()
  } else {
    res.status(403).json({ message: 'Access denied. Students only.' })
  }
}

// Check if user is an admin
export const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next()
  } else {
    res.status(403).json({ message: 'Access denied. Admins only.' })
  }
}
