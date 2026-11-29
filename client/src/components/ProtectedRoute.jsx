import { useLocation } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { motion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { LogIn, Lock, Sparkles, Wind, HeartPulse, BookOpen, ShieldAlert } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function ProtectedRoute({ children, allowedRoles, allowedUsers }) {
    const { user: authUser, loading } = useAuth()
    const location = useLocation()

    // Sirf logged-in user
    const user = authUser

    // Loading
    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-background">
                <p className="text-muted-foreground animate-pulse">
                    Loading secure space...
                </p>
            </div>
        )
    }

    // Login required
    if (!user) {
        return (
            <div className="flex flex-col min-h-screen bg-background">
                <Navbar />
                <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 mt-32 pb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ type: "spring", stiffness: 100, damping: 20 }}
                        className="w-full max-w-md"
                    >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] bg-primary/8 blur-[120px] rounded-full pointer-events-none -z-10" />

                        <Card className="p-10 sm:p-12 bg-white/40 backdrop-blur-xl border-white/40 shadow-2xl rounded-[2.5rem] text-center relative overflow-hidden">
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

                            <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
                                className="w-20 h-20 mx-auto rounded-[1.5rem] bg-primary/10 flex items-center justify-center mb-8"
                            >
                                <Lock className="w-9 h-9 text-primary" />
                            </motion.div>

                            <h2 className="text-2xl sm:text-3xl font-serif font-medium text-foreground mb-3">
                                Sign In <span className="italic text-primary">Required</span>
                            </h2>

                            <p className="text-muted-foreground font-light leading-relaxed mb-8 text-[0.95rem]">
                                This is a safe, personal space. Log in to continue.
                            </p>

                            <Button asChild className="w-full rounded-full">
                                <Link to="/login" state={{ from: location.pathname }}>
                                    <LogIn className="w-4 h-4 mr-2" />
                                    Log In to Continue
                                </Link>
                            </Button>

                            <p className="text-sm text-muted-foreground pt-4">
                                Don't have an account?{" "}
                                <Link
                                    to="/register"
                                    className="text-primary hover:underline"
                                >
                                    Register
                                </Link>
                            </p>
                        </Card>
                    </motion.div>
                </main>
                <Footer />
            </div>
        )
    }

    // Specific users
    if (allowedUsers && !allowedUsers.includes(user?.email?.toLowerCase())) {
        return (
            <div className="flex flex-col min-h-screen bg-background">
                <Navbar />
                <main className="flex-1 flex items-center justify-center px-4">
                    <Card className="p-8 max-w-md text-center">
                        <ShieldAlert className="w-12 h-12 text-destructive mx-auto mb-4" />
                        <h2 className="text-xl font-bold mb-2">Access Restricted</h2>
                        <p className="text-muted-foreground mb-6">
                            You are not authorized to access this page.
                        </p>
                        <Button asChild>
                            <Link to="/">Go Home</Link>
                        </Button>
                    </Card>
                </main>
                <Footer />
            </div>
        )
    }

    // Role check
    if (allowedRoles && !allowedRoles.includes(user?.role)) {
        return (
            <div className="flex flex-col min-h-screen bg-background">
                <Navbar />
                <main className="flex-1 flex items-center justify-center px-4">
                    <Card className="p-8 max-w-md text-center">
                        <ShieldAlert className="w-12 h-12 text-destructive mx-auto mb-4" />
                        <h2 className="text-xl font-bold mb-2">Access Denied</h2>
                        <p className="text-muted-foreground mb-6">
                            You do not have permission to access this page.
                        </p>
                        <Button asChild>
                            <Link to="/">Go Home</Link>
                        </Button>
                    </Card>
                </main>
                <Footer />
            </div>
        )
    }

    return children
}