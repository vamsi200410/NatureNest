import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useStore } from '../store/useStore';
import { ShoppingCart, ArrowLeft } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useStore();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL}/products/${id}`);
                if (res.data.success) {
                    setProduct(res.data.product);
                }
            } catch (err) {
                console.error('Failed to fetch product', err);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        if (product) {
            addToCart(product, quantity);
            navigate('/cart');
        }
    };

    if (loading) return <div className="text-center py-20 text-green-800 text-xl font-bold">Loading harvest...</div>;
    if (!product) return <div className="text-center py-20 text-red-600 text-xl font-bold">Product not found</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <button onClick={() => navigate(-1)} className="flex items-center text-green-700 hover:text-green-900 mb-8 font-semibold">
                <ArrowLeft size={20} className="mr-2" /> Back to Shop
            </button>

            <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-green-50">
                <div className="md:w-1/2 bg-gray-50">
                    <img
                        src={product.image_url || 'https://via.placeholder.com/600'}
                        alt={product.name}
                        className="w-full h-full object-cover min-h-[400px]"
                    />
                </div>
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <p className="text-sm text-green-600 font-bold uppercase tracking-widest mb-2">{product.category}</p>
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">{product.name}</h1>
                    <p className="text-3xl font-black text-green-800 mb-6">₹{product.price}</p>

                    <div className="prose text-gray-600 mb-8">
                        <p>{product.description || "A wonderful organic product straight from NatureNest Organics. 100% natural, no preservatives, and packed with health."}</p>
                    </div>

                    <div className="flex items-center gap-6 mb-8">
                        <div className="flex items-center border-2 border-green-200 rounded-full overflow-hidden">
                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                className="px-4 py-2 bg-green-50 hover:bg-green-100 text-green-800 font-bold transition-colors"
                            >-</button>
                            <span className="px-6 py-2 font-bold text-gray-900 bg-white">{quantity}</span>
                            <button
                                onClick={() => setQuantity(quantity + 1)}
                                className="px-4 py-2 bg-green-50 hover:bg-green-100 text-green-800 font-bold transition-colors"
                            >+</button>
                        </div>
                        <div className="text-sm text-gray-500 font-medium">Quantity</div>
                    </div>

                    <button
                        onClick={handleAddToCart}
                        className="w-full md:w-auto bg-yellow-400 text-green-900 px-10 py-4 rounded-full font-extrabold text-xl hover:bg-yellow-300 transition-all shadow-lg flex items-center justify-center gap-3 transform hover:scale-[1.02]"
                    >
                        <ShoppingCart size={24} />
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
