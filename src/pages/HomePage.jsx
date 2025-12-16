// import React from "react";
// import NavBar from '../components/HomePage/NavBar';
// import HeroSection from '../components/HomePage/HeroSection';
// import ServicesSection from '../components/HomePage/ServiceSection';
// import PricingSection from '../components/HomePage/PricingSection';
// import ContactSection from '../components/HomePage/ContactSection';

// function HomePage() {

//     return (
//         <div className="min-h-screen bg-white font-sans">
//             <NavBar />
//             <main>
//                 <HeroSection />
//                 <ServicesSection />
//                 <PricingSection />
//                 <ContactSection />
//             </main>
//             <footer className="py-8 bg-[#0B0C0F] text-center text-gray-400 border-t border-white/10">
//                 &copy; {new Date().getFullYear()} SHIFA LAUNDRY. All rights reserved.
//             </footer>
//         </div>
//     );
// }

// export default HomePage;


import React, { useState, useEffect } from "react";
import NavBar from '../components/HomePage/NavBar';
import HeroSection from '../components/HomePage/HeroSection';
import ServicesSection from '../components/HomePage/ServiceSection';
import PricingSection from '../components/HomePage/PricingSection';
import ContactSection from '../components/HomePage/ContactSection';

function HomePage() {

    let [number, setNumber] = useState(0);

    // useEffect(() => {
        
    // },[])

    useEffect(() => {
        setNumber(10)
    },[])

    // console.log('first')

    console.log('second')

    const fahad = () => {
        setNumber(number + 1);
    }



    return (
        <div>

            <p>{number}</p>

            <button onClick={fahad}>Increase ++ </button>
            
        </div>
    )
}

export default HomePage;