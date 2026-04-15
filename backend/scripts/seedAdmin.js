import mongoose from 'mongoose'
import dotenv from 'dotenv'
import User from '../models/User.js'

dotenv.config()

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Connected to MongoDB')

    // Check if admin already exists
    const existingAdmin = await User.findOne({ role: 'admin' })
    if (existingAdmin) {
      console.log('Admin user already exists:')
      console.log(`  Email: ${existingAdmin.email}`)
      await mongoose.disconnect()
      return
    }

    // Create admin user
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin'
    })

    console.log('Admin user created successfully!')
    console.log('  Email: admin@example.com')
    console.log('  Password: admin123')
    console.log('')
    console.log('Please change the password after first login!')

    await mongoose.disconnect()
  } catch (error) {
    console.error('Error seeding admin:', error)
    process.exit(1)
  }
}

seedAdmin()
