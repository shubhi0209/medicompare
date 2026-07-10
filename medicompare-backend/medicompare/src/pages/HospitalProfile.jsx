import { openRazorpay } from '../utils/payment'
import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
function HospitalProfile() {
    const [paymentId, setPaymentId] = useState(null)
    const { id } = useParams()
    const navigate = useNavigate()
    const [hospital, setHospital] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [selectedSlot, setSelectedSlot] = useState(null)
    const [booked, setBooked] = useState(false)

    // Fetch this specific hospital from API when page loads
    useEffect(() => {
        fetch(`/api/services/${id}`)
            .then((res) => {
                if (!res.ok) throw new Error('Hospital not found')
                return res.json()
            })
            .then((data) => {
                setHospital(data)
                setLoading(false)
            })
            .catch((err) => {
                setError(err.message)
                setLoading(false)
            })
    }, [id]) // ← re-fetch if id changes in URL

    const slots = [
        { time: "9:00 AM", full: false }, { time: "9:30 AM", full: true },
        { time: "10:00 AM", full: false }, { time: "10:30 AM", full: false },
        { time: "11:00 AM", full: true }, { time: "2:00 PM", full: false },
        { time: "2:30 PM", full: false }, { time: "3:00 PM", full: false },
        { time: "4:00 PM", full: false },
    ]

    function handleConfirm() {
        if (!selectedSlot) return alert('Please select a time slot!')

        openRazorpay({
            amount: hospital.price,
            hospitalName: hospital.hospital,
            service: hospital.service,
            onSuccess: (response) => {
                // Payment done — show confirmation
                setBooked(true)
                setPaymentId(response.razorpay_payment_id)
            }
        })
    }
    // Loading state
    if (loading) return (
        <div className="bg-[#0f172a] min-h-screen flex items-center justify-center">
            <div className="text-center">
                <div className="text-5xl mb-4 animate-spin">⚙️</div>
                <p className="text-slate-400">Loading hospital details...</p>
            </div>
        </div>
    )

    // Error state
    if (error) return (
        <div className="bg-[#0f172a] min-h-screen flex items-center justify-center text-white">
            <div className="text-center">
                <div className="text-5xl mb-4">🏥</div>
                <h2 className="text-2xl font-bold mb-2">Hospital not found</h2>
                <button onClick={() => navigate('/')} className="text-cyan-400 hover:underline">
                    ← Back to Home
                </button>
            </div>
        </div>
    )

    const savings = hospital.market_high - hospital.price
    const savePct = Math.round((savings / hospital.market_high) * 100)

    return (
        <div className="bg-[#0f172a] min-h-screen">
            <Navbar />
            <div className="max-w-4xl mx-auto px-4 pt-28 pb-16">

                <button
                    onClick={() => navigate('/')}
                    className="text-slate-400 hover:text-cyan-400 text-sm mb-6 flex items-center gap-2 transition"
                >
                    ← Back to results
                </button>

                {/* Hospital Header */}
                <div className="bg-slate-800 border border-white/10 rounded-2xl p-6 mb-6">
                    <div className="flex items-start justify-between flex-wrap gap-4">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <h1 className="text-2xl font-extrabold text-white">{hospital.hospital}</h1>
                                <span className="bg-cyan-400/10 text-cyan-400 text-xs font-semibold px-3 py-1 rounded-full border border-cyan-400/20">
                                    {hospital.type}
                                </span>
                            </div>
                            <p className="text-slate-400 text-sm">📍 {hospital.location}</p>
                            <p className="text-slate-400 text-sm mt-1">📞 {hospital.phone}</p>
                            <p className="text-slate-400 text-sm mt-1">🕐 {hospital.timing}</p>
                        </div>
                        <div className="text-right">
                            <div className="text-3xl font-extrabold text-white">⭐ {hospital.rating}</div>
                            <div className="text-slate-500 text-sm">{hospital.reviews} reviews</div>
                        </div>
                    </div>
                    <p className="text-slate-400 text-sm mt-4 leading-relaxed border-t border-white/5 pt-4">
                        {hospital.about}
                    </p>
                </div>

                {/* Service + Price */}
                <div className="bg-slate-800 border border-white/10 rounded-2xl p-6 mb-6">
                    <h2 className="text-lg font-bold text-white mb-4">Service Details</h2>
                    <div className="flex items-center justify-between flex-wrap gap-4">
                        <div>
                            <p className="text-cyan-400 font-semibold text-lg">{hospital.service}</p>
                            <div className="flex items-center gap-3 mt-2">
                                <span className="text-3xl font-extrabold text-white">₹{hospital.price}</span>
                                <span className="text-slate-500 line-through text-lg">₹{hospital.market_high}</span>
                                <span className="bg-green-400/10 text-green-400 text-sm font-bold px-3 py-1 rounded-full border border-green-400/20">
                                    Save ₹{savings} ({savePct}% off)
                                </span>
                            </div>
                        </div>
                        <div className="flex gap-3 text-sm text-slate-400">
                            <div className="bg-slate-900 rounded-xl px-4 py-3 text-center">
                                <div className="text-white font-bold">🚗</div>
                                <div>{hospital.distance}</div>
                            </div>
                            <div className="bg-slate-900 rounded-xl px-4 py-3 text-center">
                                <div className="text-white font-bold">⏱</div>
                                <div>{hospital.wait_time}</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Booking */}
                <div className="bg-slate-800 border border-white/10 rounded-2xl p-6">
                    <h2 className="text-lg font-bold text-white mb-4">Book Appointment</h2>
                    {booked ? (
                        <div className="text-center py-8">
                            <div className="text-5xl mb-4">✅</div>
                            <h3 className="text-xl font-bold text-white mb-2">Booking Confirmed!</h3>
                            <p className="text-slate-400 text-sm">{hospital.service} at {hospital.hospital}</p>
                            <p className="text-cyan-400 font-semibold mt-2">{selectedSlot}</p>
                            {paymentId && (
                                <p className="text-slate-500 text-xs mt-2">Payment ID: {paymentId}</p>
                            )}
                            <button
                                onClick={() => navigate('/')}
                                className="mt-6 bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-bold px-6 py-2.5 rounded-xl transition"
                            >
                                Back to Home
                            </button>
                        </div>
                    ) : (
                        <>
                            <p className="text-slate-400 text-sm mb-4">Select a time slot:</p>
                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-6">
                                {slots.map((slot) => (
                                    <button
                                        key={slot.time}
                                        disabled={slot.full}
                                        onClick={() => setSelectedSlot(slot.time)}
                                        className={`py-2.5 rounded-xl text-sm font-semibold border transition
                      ${slot.full
                                                ? 'border-white/5 text-slate-600 cursor-not-allowed'
                                                : selectedSlot === slot.time
                                                    ? 'bg-cyan-400 text-slate-900 border-cyan-400'
                                                    : 'border-white/10 text-slate-300 hover:border-cyan-400/50'
                                            }`}
                                    >
                                        {slot.full ? `${slot.time} · Full` : slot.time}
                                    </button>
                                ))}
                            </div>
                            <button
                                onClick={handleConfirm}
                                className="w-full bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-bold py-3.5 rounded-xl text-base transition"
                            >
                                Confirm & Pay ₹{hospital.price}
                            </button>
                        </>
                    )}
                </div>

            </div>
        </div>
    )
}

export default HospitalProfile