import React, { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { ShoppingCart, Filter } from 'lucide-react';
import { useStore } from '../store/useStore';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useStore();

    // Filter states
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [inStockOnly, setInStockOnly] = useState(false);
    const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL}/products`);
                if (res.data.success) {
                    setProducts(res.data.products);
                }
            } catch (err) {
                console.error('Failed to fetch products', err);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    // Extract unique categories for the filter
    const categories = useMemo(() => {
        const cats = products.map(p => p.category).filter(Boolean);
        return [...new Set(cats)];
    }, [products]);

    // Apply filters instantly
    const filteredProducts = useMemo(() => {
        return products.filter(p => {
            // Category filter
            if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) return false;
            // Price filter
            if (p.price < priceRange.min || p.price > priceRange.max) return false;
            // Stock filter (simulated, assuming all are in stock right now unless a stock field exists)
            // If we add a stock field later, this will automatically work.
            if (inStockOnly && p.stock === 0) return false;

            return true;
        });
    }, [products, selectedCategories, priceRange, inStockOnly]);

    const handleCategoryChange = (cat) => {
        setSelectedCategories(prev =>
            prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
        );
    };

    if (loading) return <div className="text-center py-20 text-green-800 text-xl font-bold">Loading harvest...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row gap-8">

            {/* Sidebar Filters */}
            <aside className="w-full md:w-64 flex-shrink-0">
                <div className="bg-green-50/50 border border-green-100 rounded-xl p-6 sticky top-24">
                    <div className="flex items-center gap-2 mb-6 border-b border-green-200 pb-4">
                        <Filter size={20} className="text-green-800" />
                        <h2 className="text-xl font-bold text-green-900">Filters</h2>
                    </div>

                    {/* Collection / Category */}
                    <div className="mb-8">
                        <h3 className="font-bold text-green-900 mb-4">Collection</h3>
                        <div className="space-y-3">
                            {categories.map((cat, idx) => {
                                const count = products.filter(p => p.category === cat).length;
                                return (
                                    <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                                        <input
                                            type="checkbox"
                                            className="w-4 h-4 rounded border-green-300 text-green-600 focus:ring-green-500"
                                            checked={selectedCategories.includes(cat)}
                                            onChange={() => handleCategoryChange(cat)}
                                        />
                                        <span className="text-gray-700 group-hover:text-green-900 flex-grow text-sm">{cat}</span>
                                        <span className="text-gray-400 text-xs text-right">({count})</span>
                                    </label>
                                );
                            })}
                        </div>
                    </div>

                    {/* Price Range */}
                    <div className="mb-8 border-t border-green-100 pt-6">
                        <h3 className="font-bold text-green-900 mb-4">Price Range</h3>
                        <div className="flex items-center gap-4 text-sm">
                            <div className="flex flex-col flex-1">
                                <label className="text-xs text-gray-500 font-bold mb-1 uppercase">From</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                                    <input
                                        type="number"
                                        min="0"
                                        placeholder="0"
                                        className="w-full pl-7 pr-2 py-2 border border-green-200 rounded focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none transition-all text-gray-700"
                                        value={priceRange.min === 0 ? '' : priceRange.min}
                                        onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value === '' ? 0 : Number(e.target.value) }))}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col flex-1">
                                <label className="text-xs text-gray-500 font-bold mb-1 uppercase">To</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                                    <input
                                        type="number"
                                        min="0"
                                        placeholder="10000"
                                        className="w-full pl-7 pr-2 py-2 border border-green-200 rounded focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none transition-all text-gray-700"
                                        value={priceRange.max === 10000 ? '' : priceRange.max}
                                        onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value === '' ? 10000 : Number(e.target.value) }))}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Availability */}
                    <div className="border-t border-green-100 pt-6">
                        <h3 className="font-bold text-green-900 mb-4">Availability</h3>
                        <div className="space-y-3">
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 rounded border-green-300 text-green-600 focus:ring-green-500"
                                    checked={inStockOnly}
                                    onChange={(e) => setInStockOnly(e.target.checked)}
                                />
                                <span className="text-gray-700 group-hover:text-green-900 text-sm">In Stock Only</span>
                            </label>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Product Grid */}
            <main className="flex-1 pt-12 md:pt-0">
                <div className="flex justify-between items-end mb-8 border-b border-green-100 pb-4 md:mt-10">
                    <h1 className="text-3xl font-extrabold text-green-900">Our Farm Fresh Products</h1>
                    <span className="text-gray-500 font-medium">{filteredProducts.length} items found</span>
                </div>

                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredProducts.map(product => (
                            <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all border border-green-50 overflow-hidden flex flex-col group">
                                <Link to={`/product/${product.id}`} className="block h-56 bg-gray-50 relative overflow-hidden">
                                    {/* Placeholder badge if needed */}
                                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-green-800 text-xs font-black px-3 py-1 rounded-full shadow-sm z-10">
                                        {product.category || 'Fresh'}
                                    </div>
                                    <img
                                        src={product.image_url || 'https://via.placeholder.com/400'}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </Link>
                                <div className="p-5 flex-grow flex flex-col justify-between">
                                    <div>
                                        <Link to={`/product/${product.id}`} className="hover:text-green-700">
                                            <h2 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2 leading-tight">{product.name}</h2>
                                        </Link>
                                        <p className="text-gray-500 text-sm line-clamp-2 mt-2">{product.description || '100% Organic farm product.'}</p>
                                    </div>
                                    <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
                                        <span className="text-2xl font-black text-green-800">₹{product.price}</span>
                                        <button
                                            onClick={() => addToCart(product)}
                                            className="bg-yellow-400 text-orange-900 p-3 rounded-full hover:bg-yellow-300 transition-colors shadow-sm cursor-pointer transform hover:-translate-y-1"
                                            title="Add to Cart"
                                        >
                                            <ShoppingCart size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center bg-gray-50 py-16 rounded-3xl border border-dashed border-gray-200">
                        <Filter size={48} className="mx-auto text-gray-300 mb-4" />
                        <h2 className="text-xl font-bold text-gray-700">No products found fitting these filters.</h2>
                        <button
                            onClick={() => {
                                setSelectedCategories([]);
                                setInStockOnly(false);
                                setPriceRange({ min: 0, max: 10000 });
                            }}
                            className="mt-4 text-green-700 font-bold hover:underline"
                        >Clear all filters</button>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Shop;
