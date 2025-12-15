import React from "react";

function HeroSection() {

    return (
        <header id="home">


            {/* Background Image */}
            <div className="bg-cover bg-center">
                <div className="bg-gradient-to-t from-white via-white/80 to-transparent"></div>
            </div>

            {/* CONTENT */}
            <div className="max-w-7xl mx-auto h-full flex flex-col justify-center items-center text-center px-6 pt-20">

                <p className="text-sm uppercase tracking-[0.3em] font-semibold text-[#F6C453] mb-3">
                    SHIFA LAUNDRY
                </p>

                <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-gray-900 max-w-4xl">
                    Elevate Your
                    <span className="text-[#F6C453]"> Wardrobe</span> with <br className="hidden sm:inline" />
                    Unmatched Fabric Care.
                </h1>

                <p className="text-xl text-gray-700 max-w-3xl mt-6 leading-relaxed">
                    Experience unmatched precision, deep cleaning technology, and flawless finishing — crafted for those who value elegance and perfection in every detail.
                </p>

                <div className="mt-8 flex space-x-4">
                    <button className="bg-[#F6C453] text-gray-900 px-7 py-3 rounded-md text-base font-semibold hover:bg-[#e8b84a] transition-all shadow-md shadow-[#F6C453]/20">
                        Book Premium Service
                    </button>

                    <button className="px-7 py-3 text-base rounded-md border border-gray-400 text-gray-700 bg-transparent hover:bg-gray-100 hover:border-gray-500 transition-all">
                        Explore Services
                    </button>
                </div>
            </div>

            {/* STATISTICS BOX */}
            <div className="w-full p-6 md:p-10 backdrop-blur-md border-t border-gray-200 shadow-2xl shadow-gray-400/10 mt-20">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

                    <div className="border-r border-gray-100 last:border-r-0 md:pr-4">
                        <p className="text-4xl font-extrabold text-[#F6C453]">24h</p>
                        <p className="text-sm uppercase text-gray-600 tracking-wide mt-1">Delivery</p>
                    </div>

                    <div className="border-r border-gray-100 last:border-r-0 md:pr-4">
                        <p className="text-4xl font-extrabold text-gray-900">4.9</p>
                        <p className="text-sm uppercase text-gray-600 tracking-wide mt-1">Avg Rating</p>
                    </div>

                    <div className="border-r border-gray-100 last:border-r-0 md:pr-4">
                        <p className="text-4xl font-extrabold text-gray-900">100k+</p>
                        <p className="text-sm uppercase text-gray-600 tracking-wide mt-1">Garments Cleaned</p>
                    </div>

                    <div>
                        <p className="text-4xl font-extrabold text-[#F6C453]">Eco</p>
                        <p className="text-sm uppercase text-gray-600 tracking-wide mt-1">Friendly</p>
                    </div>

                </div>
            </div>

        </header>
    );
}

export default HeroSection;