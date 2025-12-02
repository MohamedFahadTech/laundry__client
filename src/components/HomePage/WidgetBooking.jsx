import React from 'react'

function Bookingwidget() {
    return (
        <div className="bg-white/95 p-6 md:p-8 rounded-lg shadow-2xl max-w-4xl border-t-4 border-amber-500">
            <h2 className="text-xl font-bold text-blue-900 mb-4">Schedule Your Garment Pickup</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input type="text" placeholder="Enter Pickup Location" className="col-span-2 p-3 border rounded-md" />
                <input type="date" className="p-3 border rounded-md" />
                <button className="bg-blue-900 text-white py-3 rounded-md">Check Availability</button>
            </div>
        </div>
    )
}

export default Bookingwidget