import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';

const Products = () => {
    const products = [
        { id: 1, name: "Motul 7100 4T Engine Oil", category: "oil", price: "₹850", years: "All Models", image: "/assets/images/motul_oil.png" },
        { id: 2, name: "Disc Brake Pads (Front)", category: "brake", price: "₹450", years: "2018-2026", image: "/assets/images/brake_pads.png" },
        { id: 3, name: "Rolon Chain Sprocket Kit", category: "chain", price: "₹1,450", years: "2015-2024", image: "/assets/images/chain_sprocket.png" },
        { id: 4, name: "NGK Spark Plug", category: "engine", price: "₹220", years: "All Models", image: "/assets/images/spark_plug.png" },
        { id: 5, name: "Exide 5Ah Battery", category: "electrical", price: "₹1,650", years: "2019-2026", image: "/assets/images/battery.png" },
        { id: 6, name: "Air Filter Assembly", category: "oil", price: "₹350", years: "2016-2025", image: "/assets/images/air_filter.png" },
        { id: 7, name: "LED Headlight Bulb", category: "electrical", price: "₹850", years: "Universal", image: "/assets/images/led_headlight.png" },
        { id: 8, name: "Clutch Plate Set", category: "engine", price: "₹2,100", years: "2015-2023", image: "/assets/images/clutch_plates.png" },
        { id: 9, name: "Rear Shock Absorber", category: "engine", price: "₹2,500", years: "Universal", image: "/assets/images/shock_absorber.png" }
    ];

    const [filter, setFilter] = useState('all');

    const filteredProducts = filter === 'all'
        ? products
        : products.filter(p => p.category === filter);

    const categories = [
        { id: 'all', label: 'All Parts' },
        { id: 'engine', label: 'Engine' },
        { id: 'brake', label: 'Brakes' },
        { id: 'electrical', label: 'Electrical' },
        { id: 'chain', label: 'Chain & Sprocket' },
        { id: 'oil', label: 'Oils & Filters' }
    ];

    return (
        <div className="pt-28 pb-20 min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-brand-dark mb-4">Spare Parts Catalog</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">Genuine spare parts for all bike models (2015-2026). Select a category to filter.</p>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setFilter(cat.id)}
                            className={`px-6 py-2 rounded-full border transition-all ${filter === cat.id
                                ? 'bg-brand-red text-white border-brand-red shadow-md'
                                : 'bg-white text-gray-600 border-gray-300 hover:border-brand-red hover:text-brand-red'
                                }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredProducts.map((p) => (
                        <div key={p.id} className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col group">
                            <div className="h-48 overflow-hidden relative bg-gray-100">
                                <img src={p.image} alt={p.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute top-2 right-2 bg-brand-dark/80 backdrop-blur text-white text-xs px-2 py-1 rounded">
                                    {p.years}
                                </div>
                            </div>
                            <div className="p-5 flex flex-col flex-grow">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{p.category}</span>
                                <h3 className="font-bold text-lg text-brand-dark mb-2 leading-tight">{p.name}</h3>
                                <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-100">
                                    <span className="text-xl font-bold text-brand-red">{p.price}</span>
                                    <a
                                        href={`https://wa.me/916281353015?text=Hi, I am interested in ${p.name} (${p.price})`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-4 py-2 bg-green-500 text-white text-sm font-semibold rounded-lg hover:bg-green-600 transition flex items-center gap-1"
                                    >
                                        <MessageCircle className="w-4 h-4" /> Enquire
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Products;
