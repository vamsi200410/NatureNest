import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useStore } from '../store/useStore';

const Checkout = () => {
    const { cart, token } = useStore();
    const navigate = useNavigate();
    const [address, setAddress] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleCheckout = async (e) => {
        e.preventDefault();
        if (cart.length === 0) return;

        setLoading(true);
        setError('');

        try {
            const payload = {
                items: cart,
                shippingAddress: address,
                totalAmount: subtotal,
            };

            const res = await axios.post(`${import.meta.env.VITE_API_URL}/orders/checkout`, payload, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (res.data.success && res.data.url) {
                // Redirect to Stripe Checkout
                window.location.href = res.data.url;
            } else {
                setError('Failed to initiate checkout.');
                setLoading(false);
            }
        } catch (err) {
            console.error(err);
            setError('Checkout error. Ensure backend Stripe is configured.');
            setLoading(false);
        }
    };

    if (cart.length === 0) {
        return (
            <div className="text-center py-20 text-gray-600 font-medium">
                <p>Your cart is empty.</p>
                <button onClick={() => navigate('/shop')} className="mt-4 text-green-700 font-bold underline">Go to Shop</button>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-extrabold text-green-900 mb-8 text-center">Checkout</h1>

            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-green-50">
                <div className="mb-10">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-green-50 pb-2">Order Summary</h2>
                    <div className="space-y-4">
                        {cart.map(item => (
                            <div key={item.id} className="flex justify-between items-center text-gray-700 font-medium">
                                <span>{item.name} <span className="text-gray-400">x{item.quantity}</span></span>
                                <span>₹{item.price * item.quantity}</span>
                            </div>
                        ))}
                        <div className="border-t-2 border-green-50 pt-4 flex justify-between items-center">
                            <span className="text-xl font-bold text-gray-900">Total</span>
                            <span className="text-2xl font-black text-green-800">₹{subtotal}</span>
                        </div>
                    </div>
                </div>

                {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm font-medium border border-red-100">{error}</div>}

                <form onSubmit={handleCheckout}>
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-green-50 pb-2">Shipping Information</h2>
                        <label className="block text-gray-700 font-semibold mb-2">Delivery Address</label>
                        <textarea
                            required
                            rows="3"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="w-full px-5 py-3 rounded-xl border-2 border-green-100 focus:border-green-500 focus:outline-none transition-colors"
                            placeholder="123 Farm Road, City, Pincode"
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full text-green-900 font-extrabold py-5 rounded-2xl text-xl shadow-lg transition-all ${loading ? 'bg-gray-300 cursor-not-allowed' : 'bg-yellow-400 hover:bg-yellow-300 hover:scale-[1.01]'
                            }`}
                    >
                        {loading ? 'Processing...' : `Pay ₹${subtotal} securely with Stripe`}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Checkout;
