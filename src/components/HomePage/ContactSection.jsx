import React, { useState } from "react";

const ContactItem = ({ icon, title, detail }) => (
    <div className="flex items-start space-x-4">
        <div 
            className="w-12 h-12 flex items-center justify-center bg-white border border-[#E6F0FF] rounded-xl shadow-md shadow-[#2E4A7D]/10 flex-shrink-0"
            aria-label={`${title} icon`}
            >
            {icon}
        </div>
        <div>
            <h4 className="font-semibold text-[#172554] text-lg">{title}</h4>
            <p className="text-gray-600">{detail}</p>
        </div>
    </div>
);

function ContactSection() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted : ", formData);
        alert(`Thank you, ${formData.name}! Your message has been sent.`);
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <section 
            id="contact" 
            className="py-28 bg-gradient-to-b from-white via-[#F7F9FF] to-white relative overflow-hidden" 
            role="region" 
            aria-labelledby="contact-heading"
        >

            {/* Background elements retain the soft blue glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(46,74,125,0.08),transparent_75%)]"></div>
            <div className="absolute top-0 right-0 w-72 h-72 bg-[#2E4A7D]/10 blur-[140px] rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#2E4A7D]/5 blur-[160px] rounded-full"></div>

            <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">

                <div className="animate-[fadeUp_0.8s_ease_forwards]">
                    <p 
                        // Accent text is now the soft Gold/Yellow
                        className="text-sm uppercase tracking-[0.3em] font-semibold text-[#F6C453] mb-3" 
                    >
                        Contact Us
                    </p>
                    <h2 
                        id="contact-heading" 
                        className="text-4xl md:text-5xl font-extrabold text-[#172554] mb-10 leading-tight" 
                    >
                        Experience <span className="text-[#F6C453]">Premium</span> Care for Your Clothes 
                        {/* The key word "Premium" is the new soft yellow accent */}
                    </h2>

                    <div className="space-y-10">
                        
                        {/* Contact Icons will use the Navy color for contrast */}
                        <ContactItem
                            title="Location"
                            detail="123 Laundry Lane, Fabric City, TX 75001"
                            icon={(
                                <svg className="w-6 h-6 text-[#2E4A7D]" fill="none" 
                                stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" 
                                strokeLinejoin="round" strokeWidth="2" 
                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z">
                                    </path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                            )}
                        />

                        <ContactItem
                            title="Phone"
                            detail="+1 (555) LAUNDRY"
                            icon={(
                                <svg className="w-6 h-6 text-[#2E4A7D]" fill="none" stroke="currentColor" 
                                viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" 
                                strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.742 21 3 14.258 3 6V5z">
                                    </path></svg>
                            )}
                        />

                        <ContactItem
                            title="Email"
                            detail="care@shifalaundry.com"
                            icon={(
                                <svg className="w-6 h-6 text-[#2E4A7D]" fill="none" stroke="currentColor" 
                                viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" 
                                strokeWidth="2" d="M3 8l7.85-5.23a1 1 0 011.3 0L21 8m-1 7l-7 4-7-4m14 0V9a2 2 0 00-2-2H6a2 2 0 00-2 2v6m14 0a2 2 0 01-2 2H6a2 2 0 01-2-2m14 0h2m-2 0V9m0 6a2 2 0 01-2 2H6a2 2 0 01-2-2m14 0a2 2 0 002-2V9a2 2 0 00-2-2H6a2 2 0 00-2 2v6"></path></svg>
                            )}
                        />
                    </div>
                </div>

                {/* Form Section */}
                <div className="p-10 bg-white shadow-2xl shadow-blue-500/10 border border-[#E6F0FF] rounded-2xl animate-[fadeUp_1s_ease_forwards]">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        
                        {/* Inputs updated with YELLOW focus rings */}
                        <div className="space-y-4">
                            <label htmlFor="name" className="sr-only">Your Name</label>
                            <input 
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Your Name"
                                // Focus ring is now soft yellow
                                className="w-full p-4 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-[#F6C453] focus:border-[#F6C453] transition duration-200"
                                value={formData.name}
                                onChange={handleChange}
                                required 
                            />
                        </div>

                        <div className="space-y-4">
                            <label htmlFor="email" className="sr-only">Your Email</label>
                            <input 
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Your Email"
                                className="w-full p-4 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-[#F6C453] focus:border-[#F6C453] transition duration-200"
                                value={formData.email}
                                onChange={handleChange}
                                required 
                            />
                        </div>

                        <div className="space-y-4">
                            <label htmlFor="message" className="sr-only">Your Message</label>
                            <textarea 
                                rows="4"
                                id="message"
                                name="message"
                                placeholder="Your Message"
                                className="w-full p-4 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-[#F6C453] focus:border-[#F6C453] transition duration-200"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>

                        {/* Button retains Navy base for professionalism */}
                        <button 
                            type="submit" 
                            className="w-full bg-amber-400 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-amber-500 transition-all shadow-lg shadow-[#2E4A7D]/30 active:scale-[0.99] transition-transform"
                        >
                            Send Message
                        </button>
                    </form>
                </div>

            </div>

            <style>{`
                @keyframes fadeUp {
                    0% { transform: translateY(40px); opacity: 0; }
                    100% { transform: translateY(0); opacity: 1; }
                }
            `}</style>
        </section>
    );
}

export default ContactSection;