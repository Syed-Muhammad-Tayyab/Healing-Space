import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext'; // Aapka Auth context
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AdminComponent from '@/components/admin/Admin'

export default function Admin() {
    const { user } = useAuth(); // User ki details fetch ki
    const navigate = useNavigate();

    useEffect(() => {
        // 🛠️ LOCAL BYPASS: Agar hum local host par hain, to testing ke liye redirect mat karo
        const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
        if (isLocal) return; 

        // SECURITY CHECK: Live server par sirf real admin enter ho sakega
        if (!user || user.role !== 'admin') {
            navigate('/'); 
        }
    }, [user, navigate]);

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <Navbar />
            <main className="flex-1 px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto w-full mt-20">
                <div className="mb-2">
                    <h1 className="text-4xl font-serif text-foreground mb-2">
                        Admin <span className="text-primary italic">Dashboard</span>
                    </h1>
                    <p className="text-muted-foreground">Manage platform data, counseling requests, and user activity.</p>
                </div>
                <AdminComponent />
            </main>
            <Footer />
        </div>
    )
}