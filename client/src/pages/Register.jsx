import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
import API_URL from '@/config/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';

export default function Register() {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'student' });
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        
        // 1. Alert add kiya taake pata chale function call ho raha hai
        console.log("Submitting:", formData);

        try {
            // API base URL comes from VITE_API_URL
            const response = await axios.post(`${API_URL}/api/auth/register`, formData);
            
            if (response.data.success) {
                alert("Account created successfully!");
                navigate('/login');
            }
        } catch (error) {
            // 3. Ye console mein error dikhayega
            console.error("Error details:", error.response?.data || error.message);
            alert("Error: " + (error.response?.data?.message || "Server se connection nahi ho raha"));
        }
    };

    return (
        <Card className="max-w-md p-8 mx-auto mt-10">
            <h1 className="text-2xl font-bold mb-6">Sign Up</h1>
            <form onSubmit={handleRegister} className="space-y-4">
                <Input placeholder="Name" onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                <Input type="email" placeholder="Email" onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                <Input type="password" placeholder="Password" onChange={(e) => setFormData({...formData, password: e.target.value})} required />
                
                <select onChange={(e) => setFormData({...formData, role: e.target.value})} className="w-full p-2 border rounded">
                    <option value="student">Student</option>
                    <option value="counselor">Counselor</option>
                </select>

                <Button type="submit" className="w-full">Register</Button>
            </form>
        </Card>
    );
}