import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle2, AlertCircle } from "lucide-react"
import { useNavigate, Link } from "react-router-dom"
import { useAuth } from '@/context/AuthContext'
const counselorPic = "/placeholder-user.jpg"

export default function CounselingComponent() {
    const navigate = useNavigate()
    const { user } = useAuth()

    const [activeTab, setActiveTab] = useState("profile")
    const [submitted, setSubmitted] = useState(false)
    const [error, setError] = useState(null)
    const [showProfile, setShowProfile] = useState(false)

    const [formData, setFormData] = useState({
        date: "",
        time: "",
        sessionType: "audio",
        concern: "",
    })

    const counselor = {
        name: "Syed Muhammad Tayyab",
        title: "Counselor · Demo Profile",
        location: "Islamabad, Pakistan",
        // Expanded Professional Bio
        bio: "This is a demo counselor profile for Healing Space. Replace it with the details of a licensed counselor before going live. Sessions follow a non-judgmental, client-centered approach focused on anxiety, stress and emotional resilience, combining CBT-informed techniques with mindfulness and practical coping tools.",
        specialties: ["Anxiety Disorders", "Depression", "Stress Management", "CBT & Talk Therapy", "Emotional Regulation", "Mindfulness"],
        email: "counselor@healingspace.app",
        phone: "+92 300 0000000"
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!formData.date || !formData.time || !formData.concern) {
            setError("Please fill all fields")
            return
        }
        setSubmitted(true)
        setTimeout(() => navigate("/student-dashboard"), 2000)
    }

    if (!user) return <div className="p-10 text-center"><h2>Please login first</h2><Link to="/login" className="text-blue-500 underline">Login</Link></div>
    if (submitted) return <div className="p-10 text-center"><CheckCircle2 className="mx-auto text-green-500 w-10 h-10" /> <h2 className="text-xl font-semibold mt-2">Booking Successful</h2></div>

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            {!showProfile ? (
                <div className="text-center p-10">
                    <Button onClick={() => setShowProfile(true)} className="text-lg py-6 px-10">
                        Main Counselor
                    </Button>
                </div>
            ) : (
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                    <TabsList className="w-full flex">
                        <TabsTrigger value="profile" className="flex-1">Profile</TabsTrigger>
                        <TabsTrigger value="book" className="flex-1">Book Session</TabsTrigger>
                    </TabsList>

                    <TabsContent value="profile">
                        <Card className="p-6 space-y-4">
                            <div className="flex gap-4 items-center">
                                <img src={counselorPic} className="w-20 h-20 rounded-full object-cover border-2 border-gray-100" alt={counselor.name} />
                                <div>
                                    <h1 className="text-2xl font-bold">{counselor.name}</h1>
                                    <p className="text-gray-500 font-medium">{counselor.title}</p>
                                    <p className="text-xs text-gray-400">{counselor.location}</p>
                                </div>
                            </div>
                            
                            <p className="text-gray-700 text-sm leading-7">{counselor.bio}</p>
                            
                            {/* Updated Specialties Tags */}
                            <div className="flex flex-wrap gap-2 pt-2">
                                {counselor.specialties.map((s, i) => (
                                    <span key={i} className="bg-sky-50 text-sky-800 px-3 py-1 rounded-md text-xs font-semibold border border-sky-100">
                                        {s}
                                    </span>
                                ))}
                            </div>

                            <div className="grid grid-cols-2 gap-3 pt-2">
                                <Button variant="outline" onClick={() => setActiveTab("book")}>Audio Session</Button>
                                <Button variant="outline" onClick={() => setActiveTab("book")}>Video Session</Button>
                            </div>

                            <div className="bg-gray-50 p-3 rounded text-sm space-y-1 mt-2">
                                <p><strong>Email:</strong> {counselor.email}</p>
                                <p><strong>Phone:</strong> {counselor.phone}</p>
                            </div>
                            
                            <button onClick={() => setShowProfile(false)} className="text-xs text-gray-400 underline w-full pt-2">Close Profile</button>
                        </Card>
                    </TabsContent>

                    <TabsContent value="book">
                        <Card className="p-6 space-y-4">
                            <h2 className="text-xl font-bold">Book Your Session</h2>
                            {error && <div className="text-red-500 flex items-center gap-2"><AlertCircle className="w-4 h-4" /> {error}</div>}
                            <Input type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
                            <Input type="time" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} />
                            <select className="w-full border p-2 rounded" value={formData.sessionType} onChange={(e) => setFormData({...formData, sessionType: e.target.value})}>
                                <option value="audio">Audio Session</option>
                                <option value="video">Video Session</option>
                            </select>
                            <Textarea placeholder="Your concern..." value={formData.concern} onChange={(e) => setFormData({...formData, concern: e.target.value})} />
                            <Button onClick={handleSubmit} className="w-full">Book Session</Button>
                        </Card>
                    </TabsContent>
                </Tabs>
            )}
        </div>
    )
}