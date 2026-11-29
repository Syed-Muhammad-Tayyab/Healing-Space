import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Chatbot from './pages/Chatbot'
import Assessment from './pages/Assessment'
import Resources from './pages/Resources'
import Community from './pages/Community'
import Counseling from './pages/Counseling'
import Emergency from './pages/Emergency'
import Admin from './pages/Admin'
import Login from './pages/Login'
import Register from './pages/Register'
import StudentDashboard from './pages/StudentDashboard'
import CounselorDashboard from './pages/CounselorDashboard'
import MeditationPage from './pages/MeditationPage'
import ExercisePage from './pages/ExercisePage'
import StrategyPage from './pages/StrategyPage'
import ProtectedRoute from './components/ProtectedRoute'
import ScrollToTop from './components/ScrollToTop'
import { AuthProvider } from './context/AuthContext'

function App() {
    const allRoles = ['admin', 'student', 'counselor'];

    // Admin emails (comma-separated in VITE_ADMIN_EMAILS)
    const allowedAdmins = (import.meta.env.VITE_ADMIN_EMAILS || 'admin@healingspace.app')
        .split(',').map((e) => e.trim().toLowerCase()).filter(Boolean);

    return (
        <AuthProvider>
            <ScrollToTop />

            <Routes>

                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/chatbot" element={<Chatbot />} />
                <Route path="/assessment" element={<Assessment />} />
                <Route path="/community" element={<Community />} />
                <Route path="/counseling" element={<Counseling />} />
                <Route path="/emergency" element={<Emergency />} />

                {/* Resources */}
                <Route
                    path="/resources"
                    element={
                        <ProtectedRoute allowedRoles={allRoles}>
                            <Resources />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/resources/meditation/:type"
                    element={
                        <ProtectedRoute allowedRoles={allRoles}>
                            <MeditationPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/resources/exercises/:type"
                    element={
                        <ProtectedRoute allowedRoles={allRoles}>
                            <ExercisePage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/resources/strategies/:slug"
                    element={
                        <ProtectedRoute allowedRoles={allRoles}>
                            <StrategyPage />
                        </ProtectedRoute>
                    }
                />

                {/* Student Dashboard */}
                <Route
                    path="/student-dashboard"
                    element={
                        <ProtectedRoute allowedRoles={['student']}>
                            <StudentDashboard />
                        </ProtectedRoute>
                    }
                />

                {/* Counselor Dashboard */}
                <Route
                    path="/counselor-dashboard"
                    element={
                        <ProtectedRoute allowedRoles={['counselor']}>
                            <CounselorDashboard />
                        </ProtectedRoute>
                    }
                />

                {/* Admin Dashboard */}
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute
                            allowedRoles={['admin']}
                            allowedUsers={allowedAdmins}
                        >
                            <Admin />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin-dashboard"
                    element={<Navigate to="/admin" replace />}
                />

                {/* 404 */}
                <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
        </AuthProvider>
    )
}

export default App