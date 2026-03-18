import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, Leaf, Droplets, Sun, ChevronRight, Star, ArrowRight, Truck, ShieldCheck, HeartPulse } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useStore } from '../store/useStore';

const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.2 }
    }
};

const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const Home = () => {
    const [featured, setFeatured] = useState([]);
    const { addToCart } = useStore();
    const { scrollYProgress } = useScroll();

    // Parallax Effects
    const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const aboutY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                const res = await axios.get(import.meta.env.VITE_API_URL + '/products');
                if (res.data.success) {
                    setFeatured(res.data.products.slice(0, 4));
                }
            } catch (err) {
                console.error(err);
            }
        };
        fetchFeatured();
    }, []);

    return (
        <div className="w-full bg-[#FAFAF8] overflow-hidden font-sans">

            {/* HERO SECTION - Cinematic & Full Width */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <motion.div style={{ y: heroY }} className="absolute inset-0 w-full h-full z-0">
                    <img
                        src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                        alt="Lush green organic farm"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-green-950/60 via-green-900/40 to-green-950/80"></div>
                </motion.div>

                {/* Floating Leaves Animation */}
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute z-10 text-green-300 opacity-30"
                        initial={{ top: "-10%", left: `${Math.random() * 100}%`, rotate: 0 }}
                        animate={{ top: "110%", left: `${Math.random() * 100}%`, rotate: 360 }}
                        transition={{ duration: 10 + Math.random() * 10, repeat: Infinity, ease: "linear", delay: i * 2 }}
                    >
                        <Leaf size={24 + Math.random() * 24} />
                    </motion.div>
                ))}

                <div className="relative z-20 text-center px-4 max-w-5xl mx-auto mt-16">
                    <motion.div variants={staggerContainer} initial="hidden" animate="show">
                        <motion.h1 variants={fadeUp} className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tight leading-tight">
                            Fresh From Nature <br /> <span className="text-yellow-400 italic font-serif">to Your Plate</span>
                        </motion.h1>
                        <motion.p variants={fadeUp} className="text-lg md:text-2xl text-green-50 mb-10 font-light max-w-3xl mx-auto">
                            Experience the pure taste of 100% organic, chemical-free produce grown with love and sustainable practices.
                        </motion.p>
                        <motion.div variants={fadeUp} className="flex gap-4 justify-center">
                            <Link to="/shop" className="group relative overflow-hidden rounded-full bg-yellow-400 text-green-950 px-10 py-5 font-bold text-lg transition-transform hover:scale-105 shadow-[0_0_40px_rgba(250,204,21,0.3)]">
                                <span className="relative z-10 flex items-center gap-2">Shop Organic Now <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></span>
                                <div className="absolute inset-0 h-full w-full bg-yellow-300 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Smooth Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-white/70"
                >
                    <span className="text-xs uppercase tracking-[0.3em] mb-2">Scroll Down</span>
                    <motion.div
                        animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"
                    />
                </motion.div>
            </section>

            {/* 3D ORGANIC FARMING FEATURES (Glassmorphism & Tilt) */}
            <section className="relative -mt-24 z-30 max-w-7xl mx-auto px-4 mb-32">
                <motion.div
                    variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                    {[
                        { icon: <ShieldCheck size={40} />, title: "100% Chemical Free", desc: "No synthetic pesticides or fertilizers. Just pure, clean earth.", color: "from-green-400/20 to-green-600/20" },
                        { icon: <Truck size={40} />, title: "Farm Fresh Delivery", desc: "Harvested daily and delivered straight to your doorstep.", color: "from-yellow-400/20 to-orange-500/20" },
                        { icon: <Leaf size={40} />, title: "Sustainable Cultivation", desc: "Regenerating soil health and conserving water for future generations.", color: "from-emerald-400/20 to-teal-600/20" }
                    ].map((feature, i) => (
                        <motion.div
                            key={i} variants={fadeUp}
                            whileHover={{ y: -10, rotateX: 5, rotateY: 5 }}
                            style={{ perspective: 1000 }}
                            className={`backdrop-blur-xl bg-white/70 border border-white/50 p-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] bg-gradient-to-br ${feature.color}`}
                        >
                            <div className="bg-white/80 w-20 h-20 rounded-2xl flex items-center justify-center text-green-800 shadow-sm mb-6 border border-white">
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-black text-gray-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-600 leading-relaxed font-medium">{feature.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* ABOUT FARM SECTION - Split Parallax Layout */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
                    >
                        <h4 className="text-green-600 font-bold uppercase tracking-widest mb-2 flex items-center gap-2"><Sun size={18} /> Our Story</h4>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">Rooted in Tradition, <br /> Growing for the Future.</h2>
                        <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                            NatureNest Organics began with a simple mission: to reconnect people with real food. We believe that what goes into the earth eventually goes into us.
                        </p>
                        <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                            Spanning over 500 acres of undisturbed land, our farm uses ancient agricultural wisdom combined with modern eco-friendly technology to produce the highest quality harvest.
                        </p>
                        <Link to="/about" className="inline-flex items-center gap-2 text-green-800 font-bold hover:text-green-600 pb-1 border-b-2 border-green-800 hover:border-green-600 transition-colors">
                            Discover Our Farm <ChevronRight size={20} />
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
                        className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl"
                    >
                        <motion.img
                            style={{ y: aboutY }}
                            src="https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Farmer holding soil"
                            className="absolute inset-0 w-full h-[140%] object-cover -top-[20%]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                        <div className="absolute bottom-10 left-10 right-10 backdrop-blur-md bg-white/20 border border-white/30 p-6 rounded-2xl text-white">
                            <p className="font-bold text-xl italic drop-shadow-md">"The ultimate goal of farming is not the growing of crops, but the cultivation and perfection of human beings."</p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* FEATURED PRODUCTS - Modern Grid */}
            <section className="py-32 bg-[#FAFAF8]">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                            <h4 className="text-green-600 font-bold uppercase tracking-widest mb-2 flex items-center gap-2"><Droplets size={18} /> Fresh Harvest</h4>
                            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">Featured Products</h2>
                        </motion.div>
                        <Link to="/shop" className="hidden md:inline-flex items-center gap-2 text-green-800 border border-green-800 px-6 py-3 rounded-full hover:bg-green-800 hover:text-white transition-all font-semibold">
                            View Entire Collection <ArrowRight size={18} />
                        </Link>
                    </div>

                    <motion.div
                        variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                    >
                        {featured.length > 0 ? featured.map(product => (
                            <motion.div
                                key={product.id} variants={fadeUp}
                                className="bg-white rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition-all overflow-hidden border border-gray-100 group flex flex-col h-full"
                            >
                                <Link to={`/product/${product.id}`} className="block h-72 relative overflow-hidden bg-gray-50 flex-shrink-0">
                                    <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm text-green-900 text-xs font-black px-4 py-1.5 rounded-full shadow-sm">
                                        {product.category || 'Organic'}
                                    </div>
                                    <img
                                        src={product.image_url || 'https://via.placeholder.com/400'}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                    />
                                    {/* Quick Hover Add Overlay */}
                                    <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                        <button
                                            onClick={(e) => { e.preventDefault(); addToCart(product); }}
                                            className="w-full bg-green-800/90 backdrop-blur-md text-white py-3 rounded-xl font-bold flex justify-center items-center gap-2 hover:bg-green-900 shadow-lg"
                                        >
                                            <ShoppingCart size={18} /> Quick Add
                                        </button>
                                    </div>
                                </Link>
                                <div className="p-6 flex-grow flex flex-col justify-between bg-white relative z-20">
                                    <div>
                                        <Link to={`/product/${product.id}`}>
                                            <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight group-hover:text-green-700 transition-colors">{product.name}</h3>
                                        </Link>
                                        <div className="flex items-center gap-1 text-yellow-400 mb-4">
                                            {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                                            <span className="text-xs text-gray-400 ml-1">(4.9)</span>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-end mt-auto">
                                        <span className="text-2xl font-black text-green-900">₹{product.price}</span>
                                        <button onClick={() => addToCart(product)} className="w-10 h-10 rounded-full bg-green-50 text-green-800 flex items-center justify-center hover:bg-yellow-400 hover:text-green-950 transition-colors md:hidden">
                                            <ShoppingCart size={18} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )) : (
                            <div className="col-span-full h-64 flex items-center justify-center">
                                <div className="animate-spin text-green-800"><Leaf size={40} /></div>
                            </div>
                        )}
                    </motion.div>

                    <div className="mt-12 text-center md:hidden">
                        <Link to="/shop" className="inline-flex items-center gap-2 text-green-800 border border-green-800 px-6 py-3 rounded-full font-semibold">
                            View Entire Collection <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS - Glassmorphism Carousel */}
            <section className="py-24 relative overflow-hidden bg-green-950 text-white">
                <div className="absolute inset-0 opacity-20">
                    <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" alt="bg" className="w-full h-full object-cover" />
                </div>
                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Loved by Our Community</h2>
                        <p className="text-green-200 text-lg">Don't just take our word for it.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "Priya Sharma", role: "Home Chef", text: "The quality of the ghee and spices is unmatched. It truly brings back the authentic taste of my grandmother's cooking." },
                            { name: "Rahul Verma", role: "Fitness Coach", text: "Finding truly organic produce is tough. NatureNest has been a lifesaver for my diet plans. The freshness is visible." },
                            { name: "Anita Reddy", role: "Mother of two", text: "I feel safe giving these fruits to my kids. Their commitment to zero chemicals makes them my only choice for groceries." }
                        ].map((testi, i) => (
                            <motion.div key={i} whileHover={{ y: -10 }} className="backdrop-blur-xl bg-white/10 border border-white/20 p-8 rounded-3xl shadow-2xl">
                                <div className="flex gap-1 text-yellow-400 mb-6">
                                    {[...Array(5)].map((_, j) => <Star key={j} size={18} fill="currentColor" />)}
                                </div>
                                <p className="text-lg leading-relaxed text-gray-100 mb-8 font-light italic">"{testi.text}"</p>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-green-400 to-yellow-400 flex items-center justify-center font-bold text-green-950 text-xl">
                                        {testi.name[0]}
                                    </div>
                                    <div>
                                        <h4 className="font-bold">{testi.name}</h4>
                                        <p className="text-sm text-green-300">{testi.role}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CALL TO ACTION BANNER */}
            <section className="py-32 bg-white relative z-10">
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
                        className="bg-gradient-to-r from-yellow-400 via-green-400 to-emerald-500 rounded-[3rem] p-12 md:p-20 shadow-2xl relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/20 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2"></div>

                        <h2 className="text-4xl md:text-6xl font-black text-green-950 mb-6 relative z-10">Ready to Embrace <br /> the Organic Life?</h2>
                        <p className="text-xl text-green-900 mb-10 font-medium max-w-2xl mx-auto relative z-10">Join thousands of happy customers who have switched to a healthier, more sustainable way of eating.</p>
                        <Link to="/shop" className="relative z-10 inline-flex items-center gap-2 bg-green-950 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-gray-900 transition-colors shadow-xl hover:shadow-2xl hover:-translate-y-1 transform">
                            Start Shopping Now <ArrowRight size={20} />
                        </Link>
                    </motion.div>
                </div>
            </section>

        </div>
    );
};

export default Home;
