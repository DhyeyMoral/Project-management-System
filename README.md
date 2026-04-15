# Student Project Management System

A full-stack MERN application for managing student academic projects with role-based access control for students and administrators.

## Features

### Student Features
- Register and login
- Submit academic projects
- Edit pending projects
- Delete projects
- View project status (Pending/Approved/Rejected)
- View admin remarks

### Admin Features
- Separate admin login
- View all submitted projects
- Approve or reject projects
- Add remarks for students
- View dashboard statistics

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication**: JWT + bcrypt

## Project Structure

```
├── src/                    # Frontend (React)
│   ├── components/         # Reusable components
│   ├── pages/              # Page components
│   ├── context/            # React Context (Auth)
│   ├── services/           # API service
│   ├── App.jsx
│   └── main.jsx
├── backend/                # Backend (Express)
│   ├── config/             # Database config
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Auth & role middleware
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── scripts/            # Utility scripts
│   └── server.js
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
- npm or yarn

### 1. Clone the repository
```bash
git clone <repository-url>
cd student-project-management
```

### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your MongoDB URI and JWT secret
# MONGODB_URI=mongodb://localhost:27017/student_projects
# JWT_SECRET=your_jwt_secret_key_here
# PORT=5000

# Seed admin user (optional)
node scripts/seedAdmin.js

# Start backend server
npm run dev
```

### 3. Setup Frontend

```bash
# In root directory
npm install

# Start frontend
npm run dev
```

### 4. Access the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

### Default Admin Credentials
After running the seed script:
- Email: admin@example.com
- Password: admin123

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register student |
| POST | `/api/auth/login` | Student login |
| POST | `/api/auth/admin/login` | Admin login |

### Projects (Student)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | Get my projects |
| POST | `/api/projects` | Create project |
| GET | `/api/projects/:id` | Get project by ID |
| PUT | `/api/projects/:id` | Update project |
| DELETE | `/api/projects/:id` | Delete project |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/projects` | Get all projects |
| GET | `/api/admin/stats` | Get dashboard stats |
| PUT | `/api/admin/projects/:id/status` | Update project status |

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/student_projects
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## License

MIT
