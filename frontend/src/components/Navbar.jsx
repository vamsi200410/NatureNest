import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Menu, X, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';

const Navbar = () => {
    const { user, cart, logout } = useStore();
    const navigate = useNavigate();
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Dynamic background on scroll
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location.pathname]);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const isHome = location.pathname === '/';

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Shop', path: '/shop' },
        { name: 'About Us', path: '/about' },
        ...(!user || user.role !== 'admin' ? [{ name: 'Contact Us', path: '/contact' }] : []),
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className={`fixed w-full top-0 z-50 transition-all duration-500 ${scrolled
                ? 'bg-white/80 backdrop-blur-lg shadow-[0_10px_30px_rgba(0,0,0,0.05)] py-3'
                : isHome ? 'bg-transparent py-6' : 'bg-green-950 py-4 shadow-md'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">

                    {/* LOGO */}
                    <div className="flex items-center">
                        <Link to="/" className={`text-2xl font-black flex items-center gap-2 group transition-colors ${scrolled ? 'text-green-950' : 'text-white'}`}>
                            <motion.span
                                whileHover={{ rotate: 180 }}
                                transition={{ duration: 0.5 }}
                                className="text-yellow-400 drop-shadow-sm flex items-center justify-center bg-green-900/20 p-1.5 rounded-lg"
                            >
                                <Leaf size={24} fill="currentColor" />
                            </motion.span>
                            NatureNest <span className="font-light">Organics</span>
                        </Link>
                    </div>

                    {/* DESKTOP NAV */}
                    <div className="hidden md:flex flex-1 justify-end items-center gap-8">
                        {location.pathname !== '/admin' && (
                            <div className="flex space-x-8">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        to={link.path}
                                        className={`relative font-semibold text-sm uppercase tracking-wider overflow-hidden group ${scrolled ? 'text-gray-600 hover:text-green-700' : 'text-white/90 hover:text-yellow-400'
                                            }`}
                                    >
                                        {link.name}
                                        <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all group-hover:w-full ${scrolled ? 'bg-green-600' : 'bg-yellow-400'}`}></span>
                                    </Link>
                                ))}
                            </div>
                        )}

                        {location.pathname === '/admin' && (
                            <div className={`font-bold uppercase tracking-wider ${scrolled ? 'text-green-800' : 'text-white'}`}>
                                Admin View
                            </div>
                        )}

                        <div className={`flex items-center space-x-6 border-l pl-6 ${scrolled ? 'border-gray-200' : 'border-white/20'}`}>
                            {location.pathname !== '/admin' && (
                                <Link to="/cart" className={`relative font-semibold transition-colors flex items-center justify-center p-2 rounded-full hover:bg-black/5 ${scrolled ? 'text-green-800' : 'text-white'}`}>
                                    <ShoppingCart size={22} />
                                    <AnimatePresence>
                                        {cartItemsCount > 0 && (
                                            <motion.span
                                                initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                                                className="absolute -top-1 -right-1 bg-yellow-400 text-green-950 text-[10px] font-black rounded-full h-5 w-5 flex items-center justify-center shadow-sm border-2 border-transparent"
                                                style={{ borderColor: scrolled ? 'white' : 'transparent' }}
                                            >
                                                {cartItemsCount}
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </Link>
                            )}

                            {user ? (
                                <div className="flex items-center space-x-4">
                                    <Link to={user.role === 'admin' ? '/admin' : '/profile'} className={`flex items-center gap-2 font-semibold hover:opacity-80 transition-opacity ${scrolled ? 'text-green-800' : 'text-white'}`}>
                                        <div className="w-8 h-8 rounded-full bg-yellow-400 text-green-950 flex items-center justify-center font-bold shadow-sm">
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <span className="text-sm hidden lg:block">{user.name}</span>
                                    </Link>
                                    <button onClick={handleLogout} className={`p-2 rounded-full hover:bg-red-500/10 transition-colors ${scrolled ? 'text-gray-400 hover:text-red-500' : 'text-white/70 hover:text-red-400'}`} title="Logout">
                                        <LogOut size={20} />
                                    </button>
                                </div>
                            ) : (
                                <Link to="/login" className={`px-6 py-2.5 rounded-full font-bold text-sm transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 ${scrolled
                                    ? 'bg-green-900 text-white hover:bg-green-800'
                                    : 'bg-yellow-400 text-green-950 hover:bg-yellow-300'
                                    }`}>
                                    Sign In
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* MOBILE TOGGLE */}
                    <div className="md:hidden flex items-center gap-4">
                        {location.pathname !== '/admin' && (
                            <Link to="/cart" className={`relative p-2 ${scrolled ? 'text-green-800' : 'text-white'}`}>
                                <ShoppingCart size={24} />
                                {cartItemsCount > 0 && (
                                    <span className="absolute 0 top-0 right-0 bg-yellow-400 text-green-950 text-[10px] font-black rounded-full h-5 w-5 flex items-center justify-center border-2 border-transparent">
                                        {cartItemsCount}
                                    </span>
                                )}
                            </Link>
                        )}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className={`p-2 rounded-lg ${scrolled ? 'text-green-950 bg-green-50' : 'text-white bg-white/10'}`}
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* MOBILE DROPDOWN */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-gray-100 shadow-xl overflow-hidden"
                    >
                        <div className="px-4 py-6 flex flex-col space-y-4">
                            {location.pathname !== '/admin' && navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="text-gray-800 font-bold text-lg p-2 rounded-lg hover:bg-green-50 hover:text-green-700"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            {location.pathname === '/admin' && (
                                <div className="text-gray-800 font-bold text-lg p-2 rounded-lg">
                                    Admin View
                                </div>
                            )}
                            <div className="border-t border-gray-100 pt-4 mt-2">
                                {user ? (
                                    <div className="flex items-center justify-between p-2">
                                        <Link to={user.role === 'admin' ? '/admin' : '/profile'} className="flex items-center gap-3 font-bold text-green-800">
                                            <div className="w-10 h-10 rounded-full bg-yellow-400 text-green-950 flex items-center justify-center font-bold">
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                            {user.name}
                                        </Link>
                                        <button onClick={handleLogout} className="p-2 text-red-500 bg-red-50 rounded-lg font-bold flex items-center gap-2">
                                            <LogOut size={18} /> Logout
                                        </button>
                                    </div>
                                ) : (
                                    <Link to="/login" className="block text-center w-full bg-green-900 text-white font-bold py-3 rounded-xl">
                                        Sign In / Register
                                    </Link>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
