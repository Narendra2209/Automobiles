import React from 'react';
import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react';

const Contact = () => {
    return (
        <div className="pt-28 pb-20 min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-brand-dark mb-4">Get In Touch</h1>
                    <p className="text-gray-600">We are here to help you with all your bike needs.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Contact Info & Map */}
                    <div className="space-y-8">
                        {/* Info Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
                                <div className="p-3 bg-brand-red/10 text-brand-red rounded-lg"><Phone className="w-6 h-6" /></div>
                                <div>
                                    <h3 className="font-bold text-brand-dark">Call Us</h3>
                                    <p className="text-sm text-gray-500">+91 62813 53015</p>
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
                                <div className="p-3 bg-brand-red/10 text-brand-red rounded-lg"><MapPin className="w-6 h-6" /></div>
                                <div>
                                    <h3 className="font-bold text-brand-dark">Location</h3>
                                    <p className="text-sm text-gray-500">Gurazala, AP 522415</p>
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
                                <div className="p-3 bg-brand-red/10 text-brand-red rounded-lg"><Clock className="w-6 h-6" /></div>
                                <div>
                                    <h3 className="font-bold text-brand-dark">Hours</h3>
                                    <p className="text-sm text-gray-500">Mon - Sun: 9:00 AM - 9:00 PM</p>
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
                                <div className="p-3 bg-brand-red/10 text-brand-red rounded-lg"><MessageCircle className="w-6 h-6" /></div>
                                <div>
                                    <h3 className="font-bold text-brand-dark">WhatsApp</h3>
                                    <p className="text-sm text-gray-500">Chat for prices</p>
                                </div>
                            </div>
                        </div>

                        {/* Map */}
                        <div className="bg-gray-200 rounded-xl overflow-hidden h-64 shadow-md relative">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15250.78500647366!2d79.578611!3d16.583056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a6a4d1f887b5a8f%3A0x6b8a8b8b8b8b8b8b!2sGurazala%2C%20Andhra%20Pradesh%20522415%2C%20India!5e0!3m2!1sen!2sin!4v1631234567890!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                title="Map"
                            ></iframe>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                        <h3 className="text-2xl font-bold text-brand-dark mb-6">Send an Enquiry</h3>
                        <form onSubmit={(e) => { e.preventDefault(); alert('Thank you! This is a static demo form. Please call or WhatsApp us for immediate response.'); }} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                                <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition" placeholder="John Doe" required />
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                    <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition" placeholder="98765 43210" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Bike Model</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition" placeholder="e.g. Pulsar 150" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Service Type</label>
                                <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition">
                                    <option>Spare Parts Enquiry</option>
                                    <option>General Service</option>
                                    <option>Water Wash</option>
                                    <option>Major Repair</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                <textarea rows="4" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition" placeholder="Tell us what you need..."></textarea>
                            </div>

                            <button type="submit" className="w-full py-4 bg-brand-red text-white font-bold rounded-lg hover:bg-red-700 transition transform hover:-translate-y-1 shadow-lg">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
