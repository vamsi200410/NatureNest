import React, { useEffect, useState, useRef } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle, XCircle } from 'lucide-react';
import { useStore } from '../store/useStore';

const OrderConfirmation = () => {
    const [searchParams] = useSearchParams();
    const sessionId = searchParams.get('session_id');
    const navigate = useNavigate();
    const { token, clearCart } = useStore();
    const [status, setStatus] = useState('processing'); // 'processing', 'success', 'error'
    const effectRan = useRef(false);

    useEffect(() => {
        if (!sessionId) {
            navigate('/');
            return;
        }

        if (effectRan.current) return;
        effectRan.current = true;

        const confirmOrder = async () => {
            try {
                const res = await axios.post(
                    `${import.meta.env.VITE_API_URL}/orders/confirm`,
                    { sessionId },
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                if (res.data.success) {
                    setStatus('success');
                    clearCart(); // Clear cart state & localStorage here on success
                } else {
                    setStatus('error');
                }
            } catch (err) {
                console.error('Error confirming order:', err);
                setStatus('error');
            }
        };

        confirmOrder();
    }, [sessionId, token, navigate, clearCart]);

    return (
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
            {status === 'processing' && (
                <div className="bg-white p-12 rounded-3xl shadow-xl border border-yellow-100">
                    <div className="animate-spin text-5xl mb-6 mx-auto w-12 h-12 border-4 border-yellow-400 border-t-green-800 rounded-full"></div>
                    <h1 className="text-3xl font-extrabold text-gray-900 mb-4">Verifying Payment...</h1>
                    <p className="text-gray-500">Please do not refresh the page.</p>
                </div>
            )}

            {status === 'success' && (
                <div className="bg-white p-12 rounded-3xl shadow-xl border border-green-100 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-4 bg-green-500"></div>
                    <CheckCircle className="text-green-500 w-24 h-24 mx-auto mb-6" />
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Payment Successful!</h1>
                    <p className="text-xl text-gray-600 mb-8">Your organic goodies are being prepared with love.</p>
                    <div className="flex justify-center gap-4">
                        <Link to="/profile" className="bg-green-800 text-white px-8 py-4 rounded-full font-bold hover:bg-green-900 transition-colors">
                            View My Orders
                        </Link>
                        <Link to="/shop" className="bg-yellow-400 text-green-900 px-8 py-4 rounded-full font-bold hover:bg-yellow-300 transition-colors">
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            )}

            {status === 'error' && (
                <div className="bg-white p-12 rounded-3xl shadow-xl border border-red-100 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-4 bg-red-500"></div>
                    <XCircle className="text-red-500 w-24 h-24 mx-auto mb-6" />
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Payment Verification Failed</h1>
                    <p className="text-gray-600 mb-8">We couldn't verify your payment. If money was deducted, please contact support.</p>
                    <Link to="/contact" className="text-green-800 font-bold underline hover:text-green-600">
                        Contact Support
                    </Link>
                </div>
            )}
        </div>
    );
};

export default OrderConfirmation;
