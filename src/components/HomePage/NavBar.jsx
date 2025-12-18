import React, { useState } from "react";
import LoginModal from "./../Others/LoginModal";
import SignUpModal from "../Others/SignUpModal";
import BookingModal from "../Others/BookingModal"; // ✅ NEW
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

function NavBar({ onLoginClick, onSignUpClick, onBookingClick }) {

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [isSignUpOpen, setIsSignUpOpen] = useState(false); // ✅ NEW

    const [isBookingOpen, setIsBookingOpen] = useState(false); // ✅ State for Booking Modal

    const navItems = [
        { name: "Home", href: "#home" },
        { name: "Services", href: "#services" },
        { name: "Pricing", href: "#pricing" },
        { name: "Contact", href: "#contact" },
    ];

    const closeMenu = () => setIsMenuOpen(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <nav className="sticky top-0 z-50 bg-[#0B0C0F]/90 backdrop-blur-2xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.25)]">
            <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-16">
                <div className="flex justify-between items-center h-14 lg:h-20">

                    {/* LOGO */}
                    <a href="#home" className="flex flex-col cursor-pointer shrink-0">
                        <h1 className="text-xl lg:text-3xl font-bold tracking-wide text-white">
                            SHIFA <span className="text-[#F6C453]">LAUNDRY</span>
                        </h1>
                        <p className="text-[12px] text-gray-400 uppercase tracking-[0.3em] hidden sm:block">Premium Laundry • Dry Cleaning</p>
                    </a>

                    {/* DESKTOP NAV LINKS (Hidden on small screens) */}
                    <div className="hidden lg:flex lg:space-x-10">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                className="relative text-gray-300 text-md font-medium hover:text-[#F6C453] transition-all after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] pb-2 after:bg-[#F6C453] after:transition-all hover:after:w-full"
                            >
                                {item.name}
                            </a>
                        ))}
                    </div>

                    {/* DESKTOP/TABLET ACTION BUTTONS (Hidden on small mobile) */}
                    <div className="hidden md:flex items-center space-x-3">
                        <button
                            onClick={onLoginClick}
                            className="text-[#F6C453] border border-white/20 px-4 py-2.5 rounded-md text-sm font-medium transition-all 
    hover:border-[#F6C453] hover:bg-[#F6C453]/10"
                        >
                            Login
                        </button>


                        {/* SIGN UP */}
                        <button
                            onClick={onSignUpClick} // ✅ OPEN SIGNUP MODAL
                            className="bg-[#F6C453] text-black px-4 py-2 rounded-lg font-semibold"
                        >
                            Sign Up
                        </button>

                        <button
                            onClick={onBookingClick} // ✅ Add this
                            className="hidden lg:inline-flex bg-white/10 text-[#F6C453] border border-[#F6C453]/40 px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#F6C453] hover:text-black transition-all shadow-[0_0_15px_rgba(246,196,83,0.25)]"
                        >
                            Book Now
                        </button>
                    </div>

                    {/* MOBILE MENU ICON (Visible on small screens) */}
                    <div className="lg:hidden flex items-center">
                        <button onClick={toggleMenu} className="p-2 rounded-md text-gray-300 hover:text-white focus:outline-none">
                            {isMenuOpen ? (
                                <XMarkIcon className="w-7 h-7" />
                            ) : (
                                <Bars3Icon className="w-7 h-7" />
                            )}
                        </button>
                    </div>

                </div>
            </div>

            {/* 3. MOBILE MENU PANEL (Conditionally Rendered) */}
            <div className={`lg:hidden ${isMenuOpen ? 'block' : 'hidden'} absolute w-full bg-[#0B0C0F] border-t border-white/10`}>
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    {navItems.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            onClick={closeMenu} // Close menu on click
                            className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-[#F6C453] transition-colors"
                        >
                            {item.name}
                        </a>
                    ))}
                    {/* Mobile Action Buttons */}
                    <div className="pt-4 flex flex-col space-y-3">
                        <button
                            onClick={() => {
                                setIsLoginOpen(true);
                                closeMenu();
                            }}
                            className="w-full text-[#F6C453] border border-white/20 px-4 py-2.5 rounded-md text-sm font-medium transition-all hover:border-[#F6C453] hover:bg-[#F6C453]/10"
                        >
                            Login
                        </button>

                        <button
                            onClick={() => {
                                setIsSignUpOpen(true); // ✅ MOBILE SIGNUP
                                closeMenu();
                            }}
                            className="w-full bg-[#F6C453] text-black px-4 py-2 rounded-lg font-semibold"
                        >
                            Sign Up
                        </button>
                        <button
                            onClick={() => {
                                setIsBookingOpen(true); // ✅ Add this
                                closeMenu();
                            }}
                            className="w-full bg-white/10 text-[#F6C453] border border-[#F6C453]/40 px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#F6C453] hover:text-black transition-all shadow-[0_0_15px_rgba(246,196,83,0.25)]"
                        >
                            Book Now
                        </button>
                    </div>
                </div>
            </div>

        </nav>
    );
}

export default NavBar;