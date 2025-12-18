import React from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";

function BookingModal({ isOpen, onClose }) {
	// If not open, don't render anything
	if (!isOpen) return null;

	return (
		<div
			className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
			onClick={onClose} // Closes when clicking background overlay
		>
			<div
				className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative overflow-hidden transition-all transform scale-100"
				onClick={(e) => e.stopPropagation()} // Prevents closing when clicking inside the form
			>
				{/* Close Button */}
				<button
					onClick={onClose}
					className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors"
				>
					<XMarkIcon className="w-6 h-6" />
				</button>

				<div className="p-8">
					<div className="text-center mb-6">
						<h2 className="text-2xl font-bold text-[#1a1a1a]">
							Schedule Your Pickup –
						</h2>
						<p className="text-[#F6C453] font-bold text-xl">Easy & Fast!</p>
					</div>

					<form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
						<div>
							<input
								type="text"
								placeholder="Name*"
								className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-[#F6C453] transition-all"
								required
							/>
						</div>
						<div>
							<input
								type="email"
								placeholder="Email*"
								className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-[#F6C453] transition-all"
								required
							/>
						</div>
						<div>
							<input
								type="tel"
								placeholder="Phone Number*"
								className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-[#F6C453] transition-all"
								required
							/>
						</div>
						<div>
							<textarea
								placeholder="Address*"
								className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-[#F6C453] h-24 resize-none transition-all"
								required
							></textarea>
						</div>

						<div className="relative">
							<select className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-[#F6C453] bg-white appearance-none cursor-pointer">
								<option value="">Choose Services*</option>
								<option value="laundry">Laundry</option>
								<option value="dry">Dry Cleaning</option>
								<option value="ironing">Ironing</option>
							</select>
							<div className="absolute right-3 top-4 pointer-events-none text-gray-400">
								<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
							</div>
						</div>

						<button
							type="submit"
							className="w-full bg-[#0B3D66] hover:bg-[#072a46] text-white font-bold py-4 rounded-lg transition-all mt-4 shadow-lg active:scale-[0.98]"
						>
							Schedule Pickup
						</button>
					</form>
				</div>
			</div>
		</div>
	);
}

export default BookingModal;