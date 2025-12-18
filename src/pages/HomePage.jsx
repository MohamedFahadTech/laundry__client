import React, {useState} from "react";
import NavBar from '../components/HomePage/NavBar';
import HeroSection from '../components/HomePage/HeroSection';
import ServicesSection from '../components/HomePage/ServiceSection';
import PricingSection from '../components/HomePage/PricingSection';
import ContactSection from '../components/HomePage/ContactSection';
import LoginModal from "../components/Others/LoginModal";
import SignUpModal from "../components/Others/SignUpModal";
import BookingModal from "../components/Others/BookingModal";

function HomePage() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans">
      <NavBar
        onLoginClick={() => setIsLoginOpen(true)}
        onSignUpClick={() => setIsSignUpOpen(true)}
        onBookingClick={() => setIsBookingOpen(true)}
      />

      <main>
        <HeroSection />
        <ServicesSection />
        <PricingSection />
        <ContactSection />
      </main>

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
      />

      <SignUpModal
        openModal={isSignUpOpen}
        onClose={() => setIsSignUpOpen(false)}
        gotoLogin={() => {
          setIsSignUpOpen(false);
          setIsLoginOpen(true);
        }}
      />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </div>
  );
}


export default HomePage;


// import React, { useState, useEffect } from "react";
// import NavBar from '../components/HomePage/NavBar';
// import HeroSection from '../components/HomePage/HeroSection';
// import ServicesSection from '../components/HomePage/ServiceSection';
// import PricingSection from '../components/HomePage/PricingSection';
// import ContactSection from '../components/HomePage/ContactSection';

// function HomePage() {

//     let [number, setNumber] = useState(0);

//     // useEffect(() => {
        
//     // },[])

//     useEffect(() => {
//         setNumber(10)
//     },[])

//     // console.log('first')

//     console.log('second')

//     const fahad = () => {
//         setNumber(number + 1);
//     }



//     return (
//         <div>

//             <p>{number}</p>

//             <button onClick={fahad}>Increase ++ </button>
            
//         </div>
//     )
// }

// export default HomePage;