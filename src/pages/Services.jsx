import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ShoppingCart, CheckCircle, ArrowRight, Wrench, Settings, Droplet, ShowerHead } from 'lucide-react';

const Services = () => {
    return (
        <div className="pt-28 pb-20 min-h-screen bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-brand-dark mb-4">Our Premium Services</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">We provide end-to-end bike care solutions with advanced tools and expert mechanics.</p>
                    <div className="w-24 h-1 bg-brand-red mx-auto rounded-full mt-6"></div>
                </div>

                <div className="space-y-12">
                    {/* Service 1 */}
                    <div className="flex flex-col md:flex-row bg-gray-50 rounded-3xl overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                        <div className="md:w-1/3 bg-brand-dark p-12 flex items-center justify-center text-brand-red relative overflow-hidden">
                            <ShoppingBag className="w-32 h-32 opacity-20 absolute scale-150" />
                            <ShoppingCart className="w-24 h-24 relative z-10" />
                        </div>
                        <div className="md:w-2/3 p-10 flex flex-col justify-center">
                            <h3 className="text-2xl font-bold text-brand-dark mb-4">Genuine Spare Parts Sales</h3>
                            <p className="text-gray-600 leading-relaxed mb-6">
                                We stock appropriate spare parts for all major bike brands including Hero, Honda, Bajaj, TVS, Yamaha, and Royal Enfield. From engine components to electrical fittings, we ensure 100% genuine quality for longevity and performance.
                            </p>
                            <ul className="space-y-2 mb-8">
                                <li className="flex items-center gap-2 text-gray-700"><CheckCircle className="w-5 h-5 text-green-500" /> Engine & Gearbox Parts</li>
                                <li className="flex items-center gap-2 text-gray-700"><CheckCircle className="w-5 h-5 text-green-500" /> Brakes, Tyres & Suspension</li>
                                <li className="flex items-center gap-2 text-gray-700"><CheckCircle className="w-5 h-5 text-green-500" /> Lights, Indicators & Batteries</li>
                            </ul>
                            <Link to="/products" className="inline-flex items-center gap-2 text-brand-red font-bold hover:gap-3 transition-all">View Products <ArrowRight className="w-4 h-4" /></Link>
                        </div>
                    </div>

                    {/* Service 2 */}
                    <div className="flex flex-col md:flex-row-reverse bg-gray-50 rounded-3xl overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                        <div className="md:w-1/3 bg-brand-red p-12 flex items-center justify-center text-white relative overflow-hidden">
                            <Wrench className="w-32 h-32 opacity-20 absolute scale-150" />
                            <Settings className="w-24 h-24 relative z-10" />
                        </div>
                        <div className="md:w-2/3 p-10 flex flex-col justify-center">
                            <h3 className="text-2xl font-bold text-brand-dark mb-4">Expert Bike Repair & Maintenance</h3>
                            <p className="text-gray-600 leading-relaxed mb-6">
                                Our workshop is equipped with modern tools to handle everything from general service to complex engine rebuilds. Our mechanics are specialists in diagnosing issues for bikes from model years 2015 to 2026.
                            </p>
                            <ul className="space-y-2 mb-8">
                                <li className="flex items-center gap-2 text-gray-700"><CheckCircle className="w-5 h-5 text-green-500" /> General Service (Oil, Filter, Lube)</li>
                                <li className="flex items-center gap-2 text-gray-700"><CheckCircle className="w-5 h-5 text-green-500" /> Engine Boring & Head Work</li>
                                <li className="flex items-center gap-2 text-gray-700"><CheckCircle className="w-5 h-5 text-green-500" /> Accident Repair & Denting</li>
                            </ul>
                            <a href="tel:+916281353015" className="inline-flex items-center gap-2 text-brand-red font-bold hover:gap-3 transition-all">Book Appointment <ArrowRight className="w-4 h-4" /></a>
                        </div>
                    </div>

                    {/* Service 3 */}
                    <div className="flex flex-col md:flex-row bg-gray-50 rounded-3xl overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                        <div className="md:w-1/3 bg-gray-800 p-12 flex items-center justify-center text-blue-400 relative overflow-hidden">
                            <Droplet className="w-32 h-32 opacity-20 absolute scale-150" />
                            <ShowerHead className="w-24 h-24 relative z-10" />
                        </div>
                        <div className="md:w-2/3 p-10 flex flex-col justify-center">
                            <h3 className="text-2xl font-bold text-brand-dark mb-4">Professional Water Wash</h3>
                            <p className="text-gray-600 leading-relaxed mb-6">
                                Give your bike a showroom shine with our high-pressure water wash and foam cleaning service. We ensure every corner of the bike is cleaned without damaging sensitive electrical parts.
                            </p>
                            <ul className="space-y-2 mb-8">
                                <li className="flex items-center gap-2 text-gray-700"><CheckCircle className="w-5 h-5 text-green-500" /> Foam Wash & Degreasing</li>
                                <li className="flex items-center gap-2 text-gray-700"><CheckCircle className="w-5 h-5 text-green-500" /> Chain Cleaning & Lubrication</li>
                                <li className="flex items-center gap-2 text-gray-700"><CheckCircle className="w-5 h-5 text-green-500" /> Polish & Teflon Coating</li>
                            </ul>
                            <Link to="/services" className="inline-flex items-center gap-2 text-brand-red font-bold hover:gap-3 transition-all">Visit Now <ArrowRight className="w-4 h-4" /></Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Services;
