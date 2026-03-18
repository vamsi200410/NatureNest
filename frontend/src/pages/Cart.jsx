import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight } from 'lucide-react';
import { useStore } from '../store/useStore';

const Cart = () => {
    const { cart, removeFromCart, updateCartQuantity } = useStore();
    const navigate = useNavigate();

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 pt-28">
            <h1 className="text-4xl font-extrabold text-green-900 mb-8 text-center">Your Farm Basket</h1>

            {cart.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-green-50">
                    <div className="text-6xl mb-6">🛒</div>
                    <p className="text-xl text-gray-600 mb-6 font-medium">Your basket is feeling light.</p>
                    <Link to="/shop" className="inline-block bg-yellow-400 text-green-900 px-8 py-3 rounded-full font-bold hover:bg-yellow-300 transition-colors shadow-md">
                        Fill it with Freshness
                    </Link>
                </div>
            ) : (
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Cart Items */}
                    <div className="lg:w-2/3 space-y-6">
                        {cart.map(item => (
                            <div key={item.id} className="flex flex-col sm:flex-row items-center justify-between bg-white p-6 rounded-2xl shadow-sm border border-green-50 gap-6">
                                <div className="flex items-center gap-6 w-full sm:w-auto">
                                    <img src={item.image_url || 'https://via.placeholder.com/150'} alt={item.name} className="w-24 h-24 object-cover rounded-xl shadow-inner" />
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-1">{item.name}</h3>
                                        <p className="text-green-800 font-bold mb-2">₹{item.price}</p>
                                        <button onClick={() => removeFromCart(item.id)} className="text-sm text-red-500 hover:text-red-700 flex items-center font-semibold">
                                            <Trash2 size={16} className="mr-1" /> Remove
                                        </button>
                                    </div>
                                </div>

                                <div className="flex items-center border-2 border-green-200 rounded-full overflow-hidden w-full sm:w-auto justify-center">
                                    <button
                                        onClick={() => updateCartQuantity(item.id, Math.max(1, item.quantity - 1))}
                                        className="px-4 py-2 bg-green-50 hover:bg-green-100 text-green-800 font-bold"
                                    >-</button>
                                    <span className="px-6 py-2 font-bold text-gray-900 bg-white">{item.quantity}</span>
                                    <button
                                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                                        className="px-4 py-2 bg-green-50 hover:bg-green-100 text-green-800 font-bold"
                                    >+</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="lg:w-1/3">
                        <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-green-100 sticky top-24">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
                            <div className="space-y-4 mb-6 text-gray-600">
                                <div className="flex justify-between font-medium"><span>Subtotal</span> <span className="text-gray-900">₹{subtotal}</span></div>
                                <div className="flex justify-between font-medium"><span>Delivery</span> <span className="text-green-600 font-bold text-right text-sm lg:text-base">Calculated at checkout</span></div>
                            </div>
                            <div className="border-t-2 border-green-50 pt-6 mb-8 flex justify-between items-center">
                                <span className="text-xl font-bold text-gray-900">Total</span>
                                <span className="text-3xl font-black text-green-800">₹{subtotal}</span>
                            </div>
                            <button
                                onClick={() => navigate('/checkout')}
                                className="w-full bg-yellow-400 text-green-900 px-6 py-4 rounded-full font-extrabold text-lg hover:bg-yellow-300 transition-all shadow-lg flex items-center justify-center gap-2"
                            >
                                Proceed to Checkout <ArrowRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
