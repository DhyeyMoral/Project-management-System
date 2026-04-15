import User from '../models/User.js'
import { generateToken } from '../middleware/authMiddleware.js'

// @desc    Register a new student
// @route   POST /api/auth/register
// @access  Public
export const registerStudent = async (req, res) => {
  try {
    const { name, email, enrollmentNo, password } = req.body

    // Check if user already exists
    const userExists = await User.findOne({ $or: [{ email }, { enrollmentNo }] })
    if (userExists) {
      return res.status(400).json({ 
        message: userExists.email === email 
          ? 'Email already registered' 
          : 'Enrollment number already registered' 
      })
    }

    // Create user
    const user = await User.create({
      name,
      email,
      enrollmentNo,
      password,
      role: 'student'
    })

    res.status(201).json({
      message: 'Registration successful',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        enrollmentNo: user.enrollmentNo,
        role: user.role
      }
    })
  } catch (error) {
    console.error('Registration error:', error)
    res.status(500).json({ message: 'Server error during registration' })
  }
}

// @desc    Login student
// @route   POST /api/auth/login
// @access  Public
export const loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body

    // Find user by email
    const user = await User.findOne({ email, role: 'student' }).select('+password')
    
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    // Check password
    const isMatch = await user.matchPassword(password)
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    res.json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        enrollmentNo: user.enrollmentNo,
        role: user.role
      },
      token: generateToken(user._id)
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ message: 'Server error during login' })
  }
}

// @desc    Login admin
// @route   POST /api/auth/admin/login
// @access  Public
export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body

    // Find admin by email
    const admin = await User.findOne({ email, role: 'admin' }).select('+password')
    
    if (!admin) {
      return res.status(401).json({ message: 'Invalid admin credentials' })
    }

    // Check password
    const isMatch = await admin.matchPassword(password)
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid admin credentials' })
    }

    res.json({
      user: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      },
      token: generateToken(admin._id)
    })
  } catch (error) {
    console.error('Admin login error:', error)
    res.status(500).json({ message: 'Server error during login' })
  }
}
