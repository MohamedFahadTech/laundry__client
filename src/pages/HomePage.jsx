// src/pages/HomePage.jsx
import React from "react";
import NavBar from '../components/HomePage/NavBar';
import HeroSection from '../components/HomePage/HeroSection';
import ServicesSection from '../components/HomePage/ServiceSection';
import PricingSection from '../components/HomePage/PricingSection';
import ContactSection from '../components/HomePage/ContactSection';
// You would also create a LocationsSection and use it here.

function HomePage() {

    return (
        <div className="min-h-screen bg-white font-sans">
            <NavBar />
            
            <main>
                {/* Home Section (ID is inside HeroSection.jsx) */}
                <HeroSection /> 
                
                {/* Services Section */}
                <ServicesSection />
                
                {/* Pricing Section */}
                <PricingSection />

                {/* Locations Section - Placeholder for you to implement */}
                <section id="locations" className="py-24 bg-white border-t border-gray-100">
                    <div className="max-w-7xl mx-auto px-6 text-center">
                         <h2 className="text-4xl font-extrabold text-gray-900">
                            Our <span className="text-[#F6C453]">Locations</span> (Map integration goes here)
                        </h2>
                        <p className="mt-4 text-lg text-gray-600">Find the nearest SHIFA LAUNDRY store to you.</p>
                    </div>
                </section>
                
                {/* Contact Section */}
                <ContactSection />
            </main>

            {/* Footer - Recommended to add one here */}
            <footer className="py-8 bg-[#0B0C0F] text-center text-gray-400 border-t border-white/10">
                &copy; {new Date().getFullYear()} SHIFA LAUNDRY. All rights reserved.
            </footer>
        </div>
    );
}

export default HomePage;