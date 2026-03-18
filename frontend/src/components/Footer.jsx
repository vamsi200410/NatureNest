import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-white text-xl font-bold mb-4 flex items-center gap-2">
                        <span className="text-yellow-400">🌿</span> NatureNest Organics
                    </h3>
                    <p className="text-sm">
                        100% Natural and Organic products fresh from our farms to your table. No preservatives, pure health.
                    </p>
                </div>
                <div>
                    <h4 className="text-white font-semibold mb-4">Quick Links</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link to="/shop" className="hover:text-yellow-400">Shop All</Link></li>
                        <li><Link to="/about" className="hover:text-yellow-400">About Us</Link></li>
                        <li><Link to="/contact" className="hover:text-yellow-400">Contact</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-semibold mb-4">Legal</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link to="#" className="hover:text-yellow-400">Terms of Service</Link></li>
                        <li><Link to="#" className="hover:text-yellow-400">Privacy Policy</Link></li>
                        <li><Link to="#" className="hover:text-yellow-400">Refund Policy</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-semibold mb-4">Contact</h4>
                    <ul className="space-y-2 text-sm">
                        <li>Email: support@naturenest.com</li>
                        <li>Phone: +91 98765 43210</li>
                        <li>Hyderabad, Telangana</li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 text-sm text-center">
                &copy; {new Date().getFullYear()} NatureNest Organics. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
