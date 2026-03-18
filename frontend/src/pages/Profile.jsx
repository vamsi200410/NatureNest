import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useStore } from '../store/useStore';

const Profile = () => {
    const { user, token } = useStore();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL}/orders/my-orders`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.data.success) {
                    setOrders(res.data.orders);
                }
            } catch (err) {
                console.error('Failed to fetch orders', err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, [token]);

    return (
        <div className="max-w-6xl mx-auto px-4 py-12 pt-28">
            <div className="bg-white rounded-3xl shadow-xl p-8 mb-12 border border-green-50 flex items-center gap-6">
                <div className="w-20 h-20 bg-green-100 text-green-800 rounded-full flex items-center justify-center text-3xl font-bold uppercase">
                    {user.name.charAt(0)}
                </div>
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900">{user.name}</h1>
                    <p className="text-gray-500">{user.email}</p>
                </div>
            </div>

            <h2 className="text-2xl font-bold text-green-900 mb-6">Order History</h2>

            {loading ? (
                <div className="text-center py-10 text-gray-500">Loading your farm fresh history...</div>
            ) : orders.length === 0 ? (
                <div className="bg-white rounded-2xl p-10 text-center shadow-sm border border-green-50">
                    <p className="text-xl text-gray-600 mb-4 font-medium">You haven't placed any orders yet.</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map(order => (
                        <div key={order.id} className="bg-white rounded-2xl p-6 shadow-sm border border-green-50">
                            <div className="flex flex-wrap justify-between items-center border-b border-gray-100 pb-4 mb-4">
                                <div>
                                    <p className="text-sm text-gray-500">Order #{order.id}</p>
                                    <p className="font-semibold text-gray-800">{new Date(order.created_at).toLocaleDateString()}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xl font-bold text-green-800">₹{order.total_amount}</p>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold inline-block mt-1 ${order.status === 'Paid' || order.status === 'Delivered' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                        }`}>
                                        {order.status}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-3">
                                {order.items.map((item, index) => (
                                    <div key={index} className="flex justify-between text-sm text-gray-600">
                                        <span>{item.name} <span className="text-gray-400">x{item.quantity}</span></span>
                                        <span>₹{item.price * item.quantity}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Profile;
