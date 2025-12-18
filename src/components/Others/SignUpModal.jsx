import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { XMarkIcon } from "@heroicons/react/24/outline";

function SignUpModal({ openModal, onClose, gotoLogin }) {
    if (!openModal) return null;

    // lock background scroll
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, []);

    return createPortal(
        <>
            {/* BACKDROP */}
            <div
                className="fixed inset-0 bg-black/50 z-[9998]"
                onClick={onClose}
            />

            {/* MODAL */}
            <div className="fixed inset-0 z-[9999] flex items-center justify-center">
                <div
                    className="relative w-full max-w-md mx-4 bg-white rounded-2xl shadow-2xl p-8"
                    onClick={(e) => e.stopPropagation()}
                >

                    {/* CLOSE */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
                    >
                        <XMarkIcon className="w-6 h-6" />
                    </button>

                    {/* HEADER */}
                    <h2 className="text-2xl font-bold text-gray-900 text-center">
                        Create Account
                    </h2>
                    <p className="text-gray-500 text-sm text-center mt-2">
                        Join SHIFA LAUNDRY today
                    </p>

                    {/* FORM */}
                    <form className="mt-6 space-y-4">
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#F6C453] outline-none"
                        />

                        <input
                            type="email"
                            placeholder="Email Address"
                            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#F6C453] outline-none"
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#F6C453] outline-none"
                        />

                        <button
                            type="submit"
                            className="w-full bg-[#F6C453] text-black py-3 rounded-lg font-semibold hover:bg-[#e3b145]"
                        >
                            Sign Up
                        </button>
                    </form>

                    {/* FOOTER */}
                    <p className="text-gray-500 text-sm text-center mt-6">
                        Already have an account?
                        <span
                            onClick={gotoLogin}
                            className="text-[#F6C453] cursor-pointer hover:underline ml-1 font-medium"
                        >
                            Login
                        </span>
                    </p>
                </div>
            </div>
        </>,
        document.body
    );
}

export default SignUpModal;
