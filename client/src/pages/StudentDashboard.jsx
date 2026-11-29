import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Link } from 'react-router-dom'
import api from '@/lib/api'

export default function StudentDashboard() {
    const [user, setUser] = useState(null)
    const [appointments, setAppointments] = useState([])
    const [activities, setActivities] = useState([])

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'))
        if (storedUser) {
            setUser(storedUser)
            fetchData()
        }
    }, [])

    const fetchData = async () => {
        try {
            const { data: appData } = await api.get('/appointment/my')
            const { data: actData } = await api.get('/activity/my')

            if (appData.success) {
                setAppointments(appData.data)
            } else {
                setAppointments([])
            }

            if (actData.success) {
                setActivities(actData.data)
            } else {
                setActivities([])
            }

        } catch (error) {
            console.error("Error fetching dashboard data:", error)

            // Demo data hata diya
            setAppointments([])
            setActivities([])
        }
    }

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <Navbar />
            <main className="flex-1 px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto w-full mt-32">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-foreground">
                        Welcome back, <span className="gradient-text">{user?.name || "Student"}</span>
                    </h1>

                    <p className="text-muted-foreground mt-2">
                        Total Sessions: {appointments.length} | Overview of your wellness journey.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <Link to="/counseling">
                        <Card className="p-6 hover:shadow-lg transition border-primary/20">
                            <CardTitle className="text-lg">Book Counseling</CardTitle>
                        </Card>
                    </Link>

                    <Link to="/resources">
                        <Card className="p-6 hover:shadow-lg transition border-primary/20">
                            <CardTitle className="text-lg">Resources</CardTitle>
                        </Card>
                    </Link>

                    <Link to="/assessment">
                        <Card className="p-6 hover:shadow-lg transition border-primary/20">
                            <CardTitle className="text-lg">Self Assessment</CardTitle>
                        </Card>
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Your Appointments ({appointments.length})</CardTitle>
                        </CardHeader>

                        <CardContent>
                            {appointments.length > 0 ? (
                                appointments.map((a) => (
                                    <div
                                        key={a._id}
                                        className="p-3 border-b flex justify-between"
                                    >
                                        <span>{a.concern}</span>
                                        <span className="text-primary font-semibold uppercase">
                                            {a.status}
                                        </span>
                                    </div>
                                ))
                            ) : (
                                <p className="text-muted-foreground">
                                    No appointments found.
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </main>
            <Footer />
        </div>
    )
}