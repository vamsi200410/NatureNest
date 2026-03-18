import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, Leaf } from 'lucide-react';
import axios from 'axios';

const staggerContainer = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState({ loading: false, success: false, error: '' });

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ loading: true, success: false, error: '' });
        try {
            const res = await axios.post(`${import.meta.env.VITE_API_URL}/contacts`, formData);
            if (res.data.success) {
                setStatus({ loading: false, success: true, error: '' });
                setFormData({ name: '', email: '', subject: '', message: '' });
                setTimeout(() => setStatus(s => ({ ...s, success: false })), 5000);
            }
        } catch (err) {
            setStatus({ loading: false, success: false, error: err.response?.data?.message || 'Something went wrong. Please try again later.' });
        }
    };

    return (
        <div className="w-full bg-[#FAFAF8] min-h-screen font-sans">

            {/* HERO SECTION */}
            <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 w-full h-full z-0">
                    <img
                        src="https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                        alt="Contact Banner"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-green-950/70"></div>
                </div>

                <div className="relative z-20 text-center px-4 max-w-3xl border-border mx-auto mt-16">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tight"
                    >
                        Get In Touch
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-lg md:text-xl text-green-100 font-light"
                    >
                        We'd love to hear from you. Whether you have a question about our products, farms, or anything else, our team is ready to answer all your questions.
                    </motion.p>
                </div>
            </section>

            {/* CONTACT CONTENT */}
            <section className="relative z-30 -mt-16 max-w-7xl mx-auto px-4 pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* INFO CARDS */}
                    <motion.div variants={staggerContainer} initial="hidden" animate="show" className="lg:col-span-1 flex flex-col gap-6">
                        {[
                            { icon: <MapPin size={28} />, title: "Our Farm", content: "123 Green Valley Road,\nHyderabad, Telangana 500033" },
                            { icon: <Phone size={28} />, title: "Call Us", content: "+91 98765 43210\nMon-Fri, 9am - 6pm" },
                            { icon: <Mail size={28} />, title: "Email Us", content: "support@naturenest.com\nhello@naturenest.com" }
                        ].map((info, idx) => (
                            <motion.div key={idx} variants={fadeUp} className="backdrop-blur-xl bg-white/80 border border-white p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] flex items-start gap-4">
                                <div className="w-14 h-14 rounded-full bg-green-50 text-green-800 flex items-center justify-center flex-shrink-0">
                                    {info.icon}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{info.title}</h3>
                                    <p className="text-gray-600 whitespace-pre-line leading-relaxed">{info.content}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* CONTACT FORM */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
                        className="lg:col-span-2 backdrop-blur-3xl bg-white rounded-[2.5rem] p-8 md:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-gray-100 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-green-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-60"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 opacity-60"></div>

                        <div className="relative z-10">
                            <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Send us a Message</h2>
                            <p className="text-gray-500 mb-8">Fill out the form below and we will get back to you as soon as possible.</p>

                            {status.success && (
                                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-xl mb-6 flex items-center gap-3 font-semibold">
                                    <div className="w-8 h-8 rounded-full bg-green-200 flex items-center justify-center"><Leaf size={16} /></div>
                                    Message sent successfully! We will contact you soon.
                                </motion.div>
                            )}

                            {status.error && (
                                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-xl mb-6 font-semibold">
                                    {status.error}
                                </motion.div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Your Name</label>
                                        <input
                                            type="text" name="name" required value={formData.name} onChange={handleChange}
                                            className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-green-500 focus:bg-white transition-colors outline-none text-gray-900"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                                        <input
                                            type="email" name="email" required value={formData.email} onChange={handleChange}
                                            className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-green-500 focus:bg-white transition-colors outline-none text-gray-900"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Subject</label>
                                    <input
                                        type="text" name="subject" value={formData.subject} onChange={handleChange}
                                        className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-green-500 focus:bg-white transition-colors outline-none text-gray-900"
                                        placeholder="How can we help you?"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                                    <textarea
                                        name="message" required rows="5" value={formData.message} onChange={handleChange}
                                        className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-green-500 focus:bg-white transition-colors outline-none text-gray-900 resize-none"
                                        placeholder="Write your message here..."
                                    ></textarea>
                                </div>

                                <button
                                    type="submit" disabled={status.loading}
                                    className="group relative overflow-hidden w-full md:w-auto inline-flex items-center justify-center gap-2 bg-green-950 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-green-900 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
                                >
                                    <span className="relative z-10 flex items-center gap-2">
                                        {status.loading ? 'Sending...' : 'Send Message'}
                                        {!status.loading && <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                                    </span>
                                    <div className="absolute inset-0 h-full w-full bg-green-800 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
