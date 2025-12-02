// src/components/ContactSection.jsx
import React from "react";

function ContactSection() {
    return (
        <section id="contact" className="py-24 bg-[#0B0C0F]">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">

                {/* Contact Info */}
                <div>
                    <p className="text-sm uppercase tracking-[0.3em] font-semibold text-[#F6C453] mb-2">
                        Get In Touch
                    </p>
                    <h2 className="text-4xl font-extrabold text-white mb-8">
                        Ready to <span className="text-[#F6C453]">Clean</span> Your Clothes?
                    </h2>

                    <div className="space-y-6 text-gray-300">
                        <div className="flex items-start space-x-4">
                            <svg className="w-6 h-6 text-[#F6C453] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                            <div>
                                <h4 className="font-semibold text-white">Location</h4>
                                <p>123 Laundry Lane, Fabric City, TX 75001</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <svg className="w-6 h-6 text-[#F6C453] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.742 21 3 14.258 3 6V5z"></path></svg>
                            <div>
                                <h4 className="font-semibold text-white">Phone</h4>
                                <p>+1 (555) LAUNDRY</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <svg className="w-6 h-6 text-[#F6C453] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.85-5.23a1 1 0 011.3 0L21 8m-1 7l-7 4-7-4m14 0V9a2 2 0 00-2-2H6a2 2 0 00-2 2v6m14 0a2 2 0 01-2 2H6a2 2 0 01-2-2m14 0h2m-2 0V9m0 6a2 2 0 01-2 2H6a2 2 0 01-2-2m14 0a2 2 0 002-2V9a2 2 0 00-2-2H6a2 2 0 00-2 2v6"></path></svg>
                            <div>
                                <h4 className="font-semibold text-white">Email</h4>
                                <p>care@shifalaundry.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form (Simple Placeholder) */}
                <div className="p-8 bg-white rounded-xl shadow-2xl">
                    <form className="space-y-4">
                        <input type="text" placeholder="Your Name" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-[#F6C453] focus:border-[#F6C453]" required />
                        <input type="email" placeholder="Your Email" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-[#F6C453] focus:border-[#F6C453]" required />
                        <textarea placeholder="Your Message" rows="4" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-[#F6C453] focus:border-[#F6C453]" required></textarea>
                        <button type="submit" className="w-full bg-[#F6C453] text-gray-900 px-7 py-3 rounded-md text-base font-semibold hover:bg-[#e8b84a] transition-all shadow-md shadow-[#F6C453]/20">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}

export default ContactSection;