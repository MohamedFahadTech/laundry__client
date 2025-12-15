import React, { useState, useEffect } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, SparklesIcon, CheckCircleIcon, CubeIcon } from "@heroicons/react/24/outline";
import Dry1 from '../../assets/Dry1.jpg'
import Dry3 from '../../assets/Dry3.jpg'

const services = [
    {
        title: "Premium Wash & Fold",
        tagline: "Everyday Clothes, Superior Clean.",
        description: "Your daily garments treated with luxury-grade detergents and deep-care cleaning. Finished soft, fresh, and folded with hotel-class precision, saving you valuable time. We use eco-friendly solutions and advanced folding techniques.",
        href: "#laundry-service",
        image: Dry1 ,
        icon: (props) => <SparklesIcon className="w-8 h-8 text-[#D4AF37]" {...props} />
    },
    { 
        title: "Specialty Dry Cleaning", 
        tagline: "Preserving Fine Fabrics & Structure.", 
        description: "Advanced, gentle solvent-based dry cleaning ensures your suits, silk, chiffon, and premium wear retain their texture, drape, and brilliance without compromise. Our process is non-toxic and ensures maximum longevity for delicate garments.", 
        href: "#dry-cleaning", 
        image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80", 
        icon: (props) => <CubeIcon className="w-8 h-8 text-[#D4AF37]" {...props} /> },
    { 
        title: "Expert Pressing & Finishing", 
        tagline: "The Perfect Professional Edge, Guaranteed.", 
        description: "High-precision steam ironing delivers crisp collars, smooth lines, and a flawless, wrinkle-free finish—giving your entire wardrobe a refined, ready-to-wear look. Every item is hand-inspected by our finishing experts.", 
        href: "#ironing", 
        image: Dry3 , 
        icon: (props) => <CheckCircleIcon className="w-8 h-8 text-[#D4AF37]" {...props} /> }
];

const ProfessionalServiceCard = ({ service }) => (
    <div className="min-w-full grid grid-cols-1 lg:grid-cols-2 items-stretch h-full">
        <div className="lg:order-last h-72 lg:h-auto relative">
            <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/30 lg:bg-black/20"></div>
        </div>
        <div className="lg:order-first p-8 sm:p-12 lg:p-16 xl:p-20 flex flex-col justify-center bg-white">
            <div className="flex items-center space-x-4 mb-4">
                {service.icon()}
                <p className="text-sm uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">{service.tagline}</p>
            </div>
            <h3 className="text-4xl sm:text-5xl font-serif font-bold text-[#2A0F4E] mb-6 leading-tight border-b-2 border-gray-100 pb-4">
                {service.title}</h3>
            <p className="text-gray-600 text-lg leading-relaxed mb-10">{service.description}</p>
            <a href={service.href} className="inline-flex self-start items-center space-x-3 text-base font-bold text-white bg-[#2A0F4E] px-8 py-3 rounded-md shadow-lg hover:bg-[#431B75] transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/50">
                <span>Request Concierge Service</span>
                <ChevronRightIcon className="w-5 h-5 ml-1" />
            </a>
        </div>
    </div>
);

function ServiceSection() {

    const [currentIndex, setCurrentIndex] = useState(0);
    const totalServices = services.length;

    useEffect(() => {
        const intervalId = setInterval(() => setCurrentIndex((prev) => (prev + 1) % totalServices), 5000);
        return () => clearInterval(intervalId);
    }, [totalServices]);

    const goToPrevious = () => setCurrentIndex((prev) => (prev - 1 + totalServices) % totalServices);
    const goToNext = () => setCurrentIndex((prev) => (prev + 1) % totalServices);

    return (
        <section id="services" className="py-24 md:py-32 bg-gray-50 font-sans">
            <div className="max-w-8xl mx-auto px-4 lg:px-16 relative">
                <div className="text-center mb-16">
                    <h3 className="text-lg uppercase tracking-[0.4em] text-gray-500 font-medium mb-3">Our Process</h3>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-extrabold tracking-tight text-[#2A0F4E]">Defining Luxury Garment Care</h2>
                </div>

                <div className="relative overflow-hidden rounded-lg shadow-xl border border-gray-100">
                    <div className="flex transition-transform duration-1000 ease-in-out" 
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                        {services.map((service, index) => <ProfessionalServiceCard key={index} service={service} />)}
                    </div>

                    <button onClick={goToPrevious} aria-label="Previous service" 
                    className="absolute top-1/2 left-0 -translate-y-1/2 w-14 h-24 bg-[#2A0F4E] text-[#D4AF37] hover:bg-[#431B75] transition duration-300 z-40 focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/50 hidden lg:flex items-center justify-center rounded-l-none">
                        <ChevronLeftIcon className="w-8 h-8 stroke-2" />
                    </button>

                    <button onClick={goToNext} aria-label="Next service" 
                    className="absolute top-1/2 right-0 -translate-y-1/2 w-14 h-24 bg-[#2A0F4E] text-[#D4AF37] hover:bg-[#431B75] transition duration-300 z-40 focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/50 hidden lg:flex items-center justify-center rounded-r-none">
                        <ChevronRightIcon className="w-8 h-8 stroke-2" />
                    </button>

                    <button onClick={goToPrevious} aria-label="Previous service" 
                    className="absolute top-1/2 left-4 -translate-y-1/2 p-3 bg-white/80 border border-gray-200 rounded-full shadow-md text-[#2A0F4E] hover:bg-[#D4AF37] hover:text-white transition duration-300 z-40 lg:hidden">
                        <ChevronLeftIcon className="w-5 h-5" />
                    </button>

                    <button onClick={goToNext} aria-label="Next service" 
                    className="absolute top-1/2 right-4 -translate-y-1/2 p-3 bg-white/80 border border-gray-200 rounded-full shadow-md text-[#2A0F4E] hover:bg-[#D4AF37] hover:text-white transition duration-300 z-40 lg:hidden">
                        <ChevronRightIcon className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex justify-center space-x-3 mt-10">
                    {services.map((_, index) => (
                        <button key={index} onClick={() => setCurrentIndex(index)} aria-label={`Go to slide ${index + 1}`} 
                        className={`h-2 transition-all duration-300 ${index === currentIndex ? "bg-[#D4AF37] w-8 rounded-full" : "bg-gray-300 w-2 rounded-full hover:bg-gray-400"}`}></button>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ServiceSection;