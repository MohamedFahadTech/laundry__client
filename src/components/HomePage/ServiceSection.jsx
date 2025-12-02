// src/components/ServicesSection.jsx
import React from "react";

function ServicesSection() {
    const services = [
        { title: "Wash & Fold", description: "Everyday laundry, perfectly cleaned and neatly folded. Hassle-free and fast." },
        { title: "Dry Cleaning", description: "Special care for delicate fabrics and suits. Zero shrinkage, flawless finish." },
        { title: "Ironing & Pressing", description: "Crisp shirts and wrinkle-free garments ready for your next event." },
        { title: "Premium Care", description: "VIP service for designer wear and luxury items with hand-finishing." },
    ];

    return (
        <section id="services" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <p className="text-sm uppercase tracking-[0.3em] font-semibold text-gray-500 mb-2">
                    Our Fabric Care
                </p>
                <h2 className="text-4xl font-extrabold text-gray-900 mb-12">
                    <span className="text-[#F6C453]">Premium</span> Laundry Services
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="p-6 border border-gray-100 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
                            <h3 className="text-xl font-bold text-[#F6C453] mb-3">{service.title}</h3>
                            <p className="text-gray-700">{service.description}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-12">
                    <button className="bg-[#F6C453] text-gray-900 px-7 py-3 rounded-md text-base font-semibold hover:bg-[#e8b84a] transition-all shadow-md shadow-[#F6C453]/20">
                        View Full Services List
                    </button>
                </div>
            </div>
        </section>
    );
}

export default ServicesSection;