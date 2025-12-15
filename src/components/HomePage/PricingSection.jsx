import React from "react";

function PricingSection() {

    const plans = [
        { name: "Basic Wash", price: "₹120 / kg", features: ["Standard Detergent", "Folded", "48h Turnaround"] },
        { name: "Premium Care", price: "₹30 /kg", features: ["Eco-Friendly Solution", "Hand Pressing", "24h Turnaround", "Stain Removal"] },
        { name: "Dry Cleaning", price: "₹50 /kg", features: ["Specialized Solvents", "Hanging Service", "Suits & Dresses", "Zero Shrinkage Guarantee"] },
    ];




    // let arr = ['Haneef', 'Fahad', 'Rahman'];

    // arr[0]

    // arr.push('Hanifa')
    // arr[3] = 'Hamdhan'


    // arr[1] = 'hanifa'

    // arr.pop()
    // delete arr[2]

    // console.log(arr)

    // let obj = { name: 'Haneef', age: 20, place: 'Trichy' }

    // console.log(obj.place)

    // const { place, name } = obj;
    // console.log('dfjkdjfkdjf', name, place)

    // obj.gender = "male"

    // console.log(obj)


    // delete obj.place;

    // console.log(obj)

    // let arr = [
    //     { name: 'Haneef', age: 10 },
    //     { name: 'Haneef', age: 10 },
    //     { name: 'Haneef', age: 10 }
    // ]

    let age = 20;

    if (age >= 18) {
        console.log('Eligible to vote')
    } else {
        console.log('Not eligible to vote')
    }

    // Ternary operator
    let a = age <=19 ? 'Hello' : 'Bye'
    console.log(a)


    return (
        <section id="pricing" className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <p className="text-sm uppercase tracking-[0.3em] font-semibold text-gray-500 mb-2">
                    Transparent Pricing
                </p>
                <h2 className="text-4xl font-extrabold text-gray-900 mb-12">
                    <span className="text-[#F6C453]">Affordable</span> Excellence
                </h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <div key={index} className={`p-8 rounded-xl shadow-xl ${plan.name === "Premium Care" ? 'bg-[#0B0C0F] text-white' : 'bg-white text-gray-900'}`}>
                            <h3 className={`text-2xl font-bold mb-4 ${plan.name === "Premium Care" ? 'text-[#F6C453]' : 'text-gray-900'}`}>
                                {plan.name}</h3>
                            <p className="text-5xl font-extrabold mb-6">
                                {plan.price}
                            </p>
                            <ul className={`space-y-3 text-left ${plan.name === "Premium Care" ? 'text-gray-300' : 'text-gray-700'}`}>
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-center space-x-2">
                                        <svg className={`w-5 h-5 ${plan.name === "Premium Care" ? 'text-[#F6C453]' : 'text-green-500'}`}
                                            fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className={`mt-8 w-full py-3 rounded-md text-sm font-semibold transition-all ${plan.name === "Premium Care" ? 'bg-[#F6C453] text-black hover:bg-[#e3b145]' : 'bg-[#F6C453]/10 text-[#F6C453] border border-[#F6C453]/40 hover:bg-[#F6C453] hover:text-black'}`}>
                                Select Plan
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default PricingSection;