import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/auth.context';
import api from '../api/axios';

export default function DashboardPage() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [produk, setProduk] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // axios otomatis bawa token dari interceptor!
        api.get('/produk')
            .then(res => setProduk(res.data.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    const handleLogout = () => { logout(); navigate('/login'); };

    return (
        <div className="min-h-screen bg-gray-900 p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-white text-2xl font-bold">Halo, {user?.name}!</h1>
                <button onClick={handleLogout} className="bg-red-600 text-white px-4 py-2 rounded-lg">Logout</button>
            </div>
            {loading ? <p className="text-gray-400">Loading...</p> : (
                <div className="grid grid-cols-3 gap-4">
                    {produk.map(p => (
                        <div key={p.id} className="bg-gray-800 p-4 rounded-xl">
                            <h3 className="text-white font-semibold">{p.nama}</h3>
                            <p className="text-green-400">Rp {p.harga.toLocaleString()}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}