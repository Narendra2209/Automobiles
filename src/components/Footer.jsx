import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-3 mb-6">
                            <img src="/assets/images/logo.png" alt="Logo" className="h-10 w-auto bg-white rounded-full p-1" />
                            <span className="text-xl font-bold">Samba Siva</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Trusted bike spare parts and service center since 2015. Quality you can rely on.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-red transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-red transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-red transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link to="/" className="hover:text-brand-red transition-colors">Home</Link></li>
                            <li><Link to="/products" className="hover:text-brand-red transition-colors">Spare Parts</Link></li>
                            <li><Link to="/services" className="hover:text-brand-red transition-colors">Services</Link></li>
                            <li><Link to="/about" className="hover:text-brand-red transition-colors">About Us</Link></li>
                            <li><Link to="/contact" className="hover:text-brand-red transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6">Services</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link to="/services" className="hover:text-brand-red transition-colors">Engine Repair</Link></li>
                            <li><Link to="/services" className="hover:text-brand-red transition-colors">Brake Service</Link></li>
                            <li><Link to="/services" className="hover:text-brand-red transition-colors">Water Wash</Link></li>
                            <li><Link to="/services" className="hover:text-brand-red transition-colors">Oil Change</Link></li>
                            <li><Link to="/products" className="hover:text-brand-red transition-colors">Genuine Parts</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6">Contact Info</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                                <span>Gurazala, Andhra Pradesh 522415</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-brand-red shrink-0" />
                                <a href="tel:+916281353015" className="hover:text-white">+91 62813 53015</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-brand-red shrink-0" />
                                <a href="mailto:info@sambasiva.com" className="hover:text-white">info@sambasiva.com</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-500">© {new Date().getFullYear()} Samba Siva Automobiles. All rights reserved.</p>
                    <div className="flex gap-6 text-sm text-gray-500">
                        <a href="#" className="hover:text-white">Privacy Policy</a>
                        <a href="#" className="hover:text-white">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
