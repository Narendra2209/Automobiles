import React from 'react';
import { MapPin } from 'lucide-react';

const About = () => {
    return (
        <div className="pt-28 pb-20 min-h-screen bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-12 items-center">
                    {/* Image Section */}
                    <div className="lg:w-1/2">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                            <img src="/assets/images/hero_bg.png" alt="About Workshop" className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            <div className="absolute bottom-6 left-6 text-white">
                                <p className="text-sm uppercase tracking-widest font-bold text-brand-red mb-1">Established 2015</p>
                                <h3 className="text-2xl font-bold">Your Trusted Mechanic</h3>
                            </div>
                        </div>
                    </div>

                    {/* Text Section */}
                    <div className="lg:w-1/2">
                        <h2 className="text-4xl font-bold text-brand-dark mb-6">About Samba Siva Automobiles</h2>
                        <p className="text-lg text-gray-600 leading-relaxed mb-6">
                            Samba Siva Automobiles is a trusted bike spare parts and service center offering complete solutions for all bikes from <span className="text-brand-red font-bold">2015 to 2026</span>. Located in the heart of the city, we have been serving thousands of satisfied customers with our honest pricing and quality work.
                        </p>
                        <p className="text-lg text-gray-600 leading-relaxed mb-8">
                            We focus on quality parts, skilled service, and customer satisfaction. Whether it's a minor repair, a major engine overhaul, or finding that rare spare part, we have you covered.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-brand-red">
                                <h4 className="font-bold text-brand-dark text-xl mb-1">10+</h4>
                                <p className="text-sm text-gray-500">Years Experience</p>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-brand-red">
                                <h4 className="font-bold text-brand-dark text-xl mb-1">5000+</h4>
                                <p className="text-sm text-gray-500">Bikes Serviced</p>
                            </div>
                        </div>

                        <div className="mt-8">
                            <a href="/contact" className="inline-flex items-center gap-2 px-8 py-3 bg-brand-dark text-white rounded-lg hover:bg-gray-800 transition">
                                Visit Us Today <MapPin className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
