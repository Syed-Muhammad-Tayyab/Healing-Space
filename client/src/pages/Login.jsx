import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import API_URL from '@/config/api' 
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { GraduationCap, User, Loader2, ArrowLeft } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { motion } from 'motion/react'

export default function Login() {
    const [role, setRole] = useState('student')
    const [formData, setFormData] = useState({ email: '', password: '' })
    const [isLoading, setIsLoading] = useState(false)
    const [message, setMessage] = useState({ type: '', text: '' })

    const { login } = useAuth()
    const navigate = useNavigate()

    const handleLogin = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        
        try {
            const { data } = await axios.post(`${API_URL}/api/auth/login`, {
                ...formData,
                role 
            })
            
            if (data.success) {
                login({ ...data, token: data.token })
                
                setTimeout(() => {
                    if (data.role === 'admin') navigate('/admin')
                    else if (data.role === 'counselor') navigate('/counselor-dashboard')
                    else navigate('/student-dashboard')
                }, 800)
            }
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Invalid email or password' })
            setIsLoading(false)
        }
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    // --- YE RAHI CHANGE WALI LINE ---
    const roles = [
        { id: 'student', label: 'My Dashboard', icon: GraduationCap }, 
        { id: 'counselor', label: 'Counselor', icon: User },
    ]

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-background">
            <motion.div className="absolute top-6 left-6 z-50">
                <Button asChild variant="ghost" className="rounded-full bg-white/40 backdrop-blur-md">
                    <Link to="/"><ArrowLeft className="w-4 h-4 mr-2" /> Home</Link>
                </Button>
            </motion.div>

            <Card className="w-full max-w-lg p-8 rounded-[2.5rem] bg-white/40 backdrop-blur-xl">
                <h1 className="text-3xl text-center mb-8 font-serif">Sign In</h1>
                
                {message.text && (
                    <div className="p-3 mb-4 text-center text-sm text-red-600 bg-red-100 rounded-full">
                        {message.text}
                    </div>
                )}
                
                <div className="flex bg-white/50 p-1.5 rounded-full mb-6">
                    {roles.map((r) => (
                        <button key={r.id} type="button" onClick={() => setRole(r.id)} 
                            className={`flex-1 py-3 rounded-full ${role === r.id ? 'bg-white text-primary' : 'text-muted-foreground'}`}>
                            {r.label}
                        </button>
                    ))}
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <Input name="email" type="email" placeholder="Email" required onChange={handleChange} className="h-14 rounded-full" />
                    <Input name="password" type="password" placeholder="Password" required onChange={handleChange} className="h-14 rounded-full" />
                    
                    <Button type="submit" disabled={isLoading} className="w-full h-14 rounded-full bg-primary text-white">
                        {isLoading ? <Loader2 className="animate-spin" /> : 'Login'}
                    </Button>
                </form>
            </Card>
        </div>
    )
}