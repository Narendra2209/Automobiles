import React from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, MessageCircle, MapPin, Award, Wrench, Tag, Clock, ShoppingBag, Settings, Droplet, ArrowRight } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <header className="relative h-screen flex items-center justify-center hero-bg text-white pt-20">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-dark/90 bottom-0 h-32"></div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <div className="inline-block px-4 py-1.5 mb-6 border border-brand-red/50 bg-brand-red/20 rounded-full backdrop-blur-md">
                        <span className="text-sm font-semibold tracking-widest uppercase">Since 2015 • Trusted Service</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                        Complete Bike Care <br />
                        <span className="text-brand-red">Parts & Repairs</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light">
                        Your one-stop destination for genuine spare parts, expert repairs, and professional water wash services for all models (2015-2026).
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <a href="tel:+916281353015" className="w-full sm:w-auto px-8 py-4 bg-brand-red text-white rounded-lg font-bold hover:bg-red-700 transition transform hover:-translate-y-1 shadow-red-500/30 shadow-lg flex items-center justify-center gap-2">
                            <PhoneCall className="w-5 h-5" /> Call Now
                        </a>
                        <a href="https://wa.me/916281353015" className="w-full sm:w-auto px-8 py-4 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 transition transform hover:-translate-y-1 shadow-green-500/30 shadow-lg flex items-center justify-center gap-2">
                            <MessageCircle className="w-5 h-5" /> WhatsApp
                        </a>
                        <Link to="/contact" className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white rounded-lg font-bold hover:bg-white hover:text-brand-dark transition transform hover:-translate-y-1 flex items-center justify-center gap-2">
                            <MapPin className="w-5 h-5" /> Visit Shop
                        </Link>
                    </div>
                </div>
            </header>

            {/* Why Choose Us */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Why Choose Us?</h2>
                        <div className="w-24 h-1 bg-brand-red mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: Award, title: "Genuine Parts", desc: "100% original spare parts for all major bike brands from 2015 to 2026." },
                            { icon: Wrench, title: "Expert Mechanics", desc: "Skilled technicians with years of experience in handling complex repairs." },
                            { icon: Tag, title: "Affordable Prices", desc: "Best market rates for both spare parts and service charges." },
                            { icon: Clock, title: "Fast Service", desc: "Quick turnaround time to get you back on the road in no time." }
                        ].map((feature, idx) => (
                            <div key={idx} className="p-8 bg-gray-50 rounded-2xl hover:shadow-xl transition duration-300 group border border-gray-100">
                                <div className="w-14 h-14 bg-brand-red/10 rounded-xl flex items-center justify-center mb-6 text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors">
                                    <feature.icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-brand-dark">{feature.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Preview */}
            <section className="py-20 bg-brand-dark text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <div>
                            <span className="text-brand-red font-bold tracking-wider uppercase mb-2 block">Our Services</span>
                            <h2 className="text-3xl md:text-4xl font-bold">What We Offer</h2>
                        </div>
                        <Link to="/services" className="text-white hover:text-brand-red transition-colors flex items-center gap-2 group">
                            View All Services <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-gray-800 p-8 rounded-2xl hover:bg-gray-700 transition duration-300">
                            <ShoppingBag className="w-10 h-10 text-brand-red mb-6" />
                            <h3 className="text-2xl font-bold mb-4">Spare Parts Sales</h3>
                            <p className="text-gray-400 mb-6">Wide range of engine parts, brakes, filters, and accessories for all models.</p>
                            <Link to="/products" className="text-brand-red hover:text-white text-sm font-semibold uppercase tracking-wider">Explore Parts</Link>
                        </div>
                        <div className="bg-gray-800 p-8 rounded-2xl hover:bg-gray-700 transition duration-300">
                            <Settings className="w-10 h-10 text-brand-red mb-6" />
                            <h3 className="text-2xl font-bold mb-4">Bike Repair</h3>
                            <p className="text-gray-400 mb-6">Full engine work, general service, oil change, and electrical troubleshooting.</p>
                            <Link to="/services" className="text-brand-red hover:text-white text-sm font-semibold uppercase tracking-wider">Book Service</Link>
                        </div>
                        <div className="bg-gray-800 p-8 rounded-2xl hover:bg-gray-700 transition duration-300">
                            <Droplet className="w-10 h-10 text-brand-red mb-6" />
                            <h3 className="text-2xl font-bold mb-4">Water Wash</h3>
                            <p className="text-gray-400 mb-6">Professional foam wash, polishing, and detailing to make your bike look new.</p>
                            <Link to="/services" className="text-brand-red hover:text-white text-sm font-semibold uppercase tracking-wider">Learn More</Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
