import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useStore } from '../store/useStore';
import { Eye, EyeOff } from 'lucide-react';
import { insforge } from '../lib/insforge';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '' });
    const [step, setStep] = useState(1);
    const [otp, setOtp] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useStore();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await axios.post(`${import.meta.env.VITE_API_URL}/auth/register`, formData);
            if (res.data.success) {
                setStep(2);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await axios.post(`${import.meta.env.VITE_API_URL}/auth/verify`, { email: formData.email, otp });
            if (res.data.success) {
                login(res.data.user, res.data.token);
                navigate('/');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Verification failed. Invalid OTP?');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        await insforge.auth.signInWithOAuth({
            provider: 'google',
            redirectTo: window.location.origin + '/',
        });
    };

    return (
        <div className="flex items-center justify-center min-h-[80vh] px-4 py-12 pt-28">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl w-full max-w-md border border-green-50">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-extrabold text-green-900 mb-2">{step === 1 ? 'Join Our Farm Family' : 'Verify Email'}</h2>
                    <p className="text-gray-500">{step === 1 ? 'Create an account to order fresh produce' : `We sent a 6-digit code to ${formData.email}`}</p>
                </div>

                {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm font-medium border border-red-100">{error}</div>}

                {step === 1 ? (
                    <>
                        <button
                            onClick={handleGoogleLogin}
                            type="button"
                            className="w-full flex items-center justify-center gap-3 border-2 border-gray-200 rounded-xl py-3 px-5 hover:bg-gray-50 transition-colors font-semibold text-gray-700"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 48 48">
                                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.35-8.16 2.35-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                            </svg>
                            Sign up with Google
                        </button>

                        <div className="flex items-center my-5">
                            <div className="flex-1 border-t border-gray-200"></div>
                            <span className="mx-4 text-gray-400 text-sm">or register with email</span>
                            <div className="flex-1 border-t border-gray-200"></div>
                        </div>

                        <form onSubmit={handleRegister} className="space-y-5">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
                            <input
                                type="text" name="name" required value={formData.name} onChange={handleChange}
                                className="w-full px-5 py-3 rounded-xl border-2 border-green-100 focus:border-green-500 focus:outline-none transition-colors"
                                placeholder="John Doe"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">Email Address</label>
                            <input
                                type="email" name="email" required value={formData.email} onChange={handleChange}
                                className="w-full px-5 py-3 rounded-xl border-2 border-green-100 focus:border-green-500 focus:outline-none transition-colors"
                                placeholder="you@example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                            <input
                                type="tel" name="phone" required value={formData.phone} onChange={handleChange}
                                className="w-full px-5 py-3 rounded-xl border-2 border-green-100 focus:border-green-500 focus:outline-none transition-colors"
                                placeholder="+91 9876543210"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'} name="password" required value={formData.password} onChange={handleChange}
                                    className="w-full px-5 py-3 rounded-xl border-2 border-green-100 focus:border-green-500 focus:outline-none transition-colors pr-12"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <button type="submit" disabled={loading} className={`w-full font-extrabold py-4 rounded-xl mt-4 transition-colors shadow-lg ${loading ? 'bg-gray-300 text-gray-600' : 'bg-yellow-400 text-green-900 hover:bg-yellow-300'}`}>
                            {loading ? 'Processing...' : 'Create Account'}
                        </button>
                     </form>
                    </>
                ) : (
                    <form onSubmit={handleVerifyOtp} className="space-y-5">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2 text-center">Enter 6-digit Code</label>
                            <input
                                type="text" required value={otp} onChange={(e) => setOtp(e.target.value)}
                                className="w-full px-5 py-4 text-center text-2xl tracking-widest font-bold rounded-xl border-2 border-green-100 focus:border-green-500 focus:outline-none transition-colors"
                                placeholder="XXXXXX"
                                maxLength={6}
                            />
                        </div>
                        <button type="submit" disabled={loading} className={`w-full font-extrabold py-4 rounded-xl mt-4 transition-colors shadow-lg ${loading ? 'bg-gray-300 text-gray-600' : 'bg-green-700 text-white hover:bg-green-800'}`}>
                            {loading ? 'Verifying...' : 'Verify & Enter'}
                        </button>
                    </form>
                )}

                {step === 1 && (
                    <p className="mt-8 text-center text-gray-600">
                        Already have an account? <Link to="/login" className="text-green-700 font-bold hover:underline">Sign In</Link>
                    </p>
                )}
            </div>
        </div>
    );
};

export default Register;
