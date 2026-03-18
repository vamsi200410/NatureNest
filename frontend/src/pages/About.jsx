import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Award, Heart, ShieldCheck } from 'lucide-react';

const About = () => {
    return (
        <div className="bg-green-50/30 min-h-screen">
            {/* Hero Section */}
            <div className="relative bg-green-950 py-32 overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-gradient-to-t from-green-950 to-transparent" />
                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="flex justify-center mb-6"
                    >
                        <div className="bg-yellow-400 p-4 rounded-full">
                            <Leaf size={40} className="text-green-950" />
                        </div>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-5xl md:text-7xl font-black text-white mb-6"
                    >
                        Nurturing <span className="text-yellow-400">Nature</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl text-green-100 max-w-2xl mx-auto font-medium leading-relaxed"
                    >
                        We believe in returning to the roots. 100% organic, locally sourced, and passionately grown for a healthier tomorrow.
                    </motion.p>
                </div>
            </div>

            {/* Our Story */}
            <div className="max-w-7xl mx-auto px-4 py-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&q=80"
                            alt="Farmer in field"
                            className="rounded-3xl shadow-2xl w-full object-cover h-[500px]"
                        />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h2 className="text-sm font-bold tracking-widest text-green-700 uppercase mb-3">Our Origins</h2>
                        <h3 className="text-4xl md:text-5xl font-black text-green-950 mb-6 leading-tight">
                            From a small patch of soil to a community of health.
                        </h3>
                        <p className="text-lg text-green-800 mb-6 leading-relaxed">
                            NatureNest Organics started with a simple observation: food was losing its connection to the earth. We set out to change that by cultivating crops the way nature intended—without harmful chemicals or synthetic pesticides.
                        </p>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            Today, we partner with local farmers who share our vision, ensuring that every product you receive is not just fresh, but truly life-giving. Our commitment is entirely to the soil, the farmers, and you.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Core Values */}
            <div className="bg-white py-24 border-y border-green-100">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-black text-green-950 mb-4">Our Core Values</h2>
                        <p className="text-lg text-gray-500 max-w-2xl mx-auto">The principles that guide everything we plant, grow, and deliver.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {/* Value 1 */}
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-green-50 rounded-3xl p-10 text-center border border-green-100 shadow-sm"
                        >
                            <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-green-700">
                                <Award size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-green-950 mb-4">Uncompromising Quality</h3>
                            <p className="text-gray-600 leading-relaxed">We never cut corners. Every product holds a purely organic certification, verifying it is as natural as possible.</p>
                        </motion.div>

                        {/* Value 2 */}
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-green-50 rounded-3xl p-10 text-center border border-green-100 shadow-sm"
                        >
                            <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-pink-600">
                                <Heart size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-green-950 mb-4">Community Focused</h3>
                            <p className="text-gray-600 leading-relaxed">We heavily invest in our local farmers, providing fair wages and supporting sustainable communal growth.</p>
                        </motion.div>

                        {/* Value 3 */}
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-green-50 rounded-3xl p-10 text-center border border-green-100 shadow-sm"
                        >
                            <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-blue-600">
                                <ShieldCheck size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-green-950 mb-4">Earth First</h3>
                            <p className="text-gray-600 leading-relaxed">Our farming practices actively restore soil health and conserve water, leaving the earth better than we found it.</p>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div className="py-24 max-w-4xl mx-auto px-4 text-center">
                <h2 className="text-4xl font-black text-green-950 mb-6">Taste the Organic Difference</h2>
                <p className="text-xl text-green-800 mb-10">Experience the unmatched flavor and nutrition of food grown in harmony with nature.</p>
                <a href="/shop" className="inline-block bg-green-950 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-gray-900 transition-colors shadow-xl hover:-translate-y-1 transform">
                    Explore Our Harvest
                </a>
            </div>

        </div>
    );
};

export default About;
