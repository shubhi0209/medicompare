import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

// ── SERVICE CARD ───────────────────────────────────────
function ServiceCard({ data, onBook, onNavigate }) {
    const savings = data.market_high - data.price
    const savePct = Math.round((savings / data.market_high) * 100)

    return (
        <div className="bg-slate-800 border border-white/10 rounded-2xl p-5 flex flex-col gap-3 hover:border-cyan-400/40 hover:shadow-lg hover:shadow-cyan-400/5 transition duration-300">
            <div className="flex items-start justify-between">
                <div>
                    <h3 className="text-base font-bold text-white">{data.hospital}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">📍 {data.location}</p>
                </div>
                {data.tag && (
                    <span className="bg-cyan-400/10 text-cyan-400 text-xs font-semibold px-2 py-1 rounded-full border border-cyan-400/20">
                        {data.tag}
                    </span>
                )}
            </div>

            <p className="text-sm text-cyan-400 font-semibold">{data.service}</p>

            <div className="flex items-center gap-3">
                <span className="text-2xl font-extrabold text-white">₹{data.price}</span>
                <span className="text-sm text-slate-500 line-through">₹{data.market_high}</span>
                <span className="text-xs bg-green-400/10 text-green-400 font-semibold px-2 py-0.5 rounded-full border border-green-400/20">
                    Save ₹{savings} ({savePct}%)
                </span>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-500">
                <span>⭐ {data.rating} ({data.reviews} reviews)</span>
                <span>🚗 {data.distance}</span>
                <span>⏱ {data.wait_time}</span>
            </div>

            <div className="flex gap-2 mt-auto">
                <button
                    onClick={() => onBook(data)}
                    className="flex-1 bg-cyan-400 hover:bg-cyan-300 text-slate-900 text-sm font-bold py-2.5 rounded-xl transition duration-200"
                >
                    Book Now
                </button>
                <button
                    onClick={() => onNavigate(data.id)}
                    className="flex-1 border border-white/10 hover:border-cyan-400/40 text-slate-300 text-sm font-semibold py-2.5 rounded-xl transition duration-200"
                >
                    View Profile
                </button>
            </div>
        </div>
    )
}

// ── BOOKING MODAL ──────────────────────────────────────
function BookingModal({ service, onClose }) {
    const [selectedSlot, setSelectedSlot] = useState(null)
    const [booked, setBooked] = useState(false)

    const slots = [
        { time: "9:00 AM", full: false }, { time: "9:30 AM", full: true },
        { time: "10:00 AM", full: false }, { time: "10:30 AM", full: false },
        { time: "11:00 AM", full: true }, { time: "2:00 PM", full: false },
        { time: "2:30 PM", full: false }, { time: "3:00 PM", full: false },
        { time: "4:00 PM", full: false },
    ]

    function handleConfirm() {
        if (!selectedSlot) return alert("Please select a time slot!")
        setBooked(true)
    }

    return (
        <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div
                className="bg-slate-800 border border-white/10 rounded-2xl p-6 w-full max-w-md"
                onClick={(e) => e.stopPropagation()}
            >
                {booked ? (
                    <div className="text-center py-6">
                        <div className="text-5xl mb-4">✅</div>
                        <h2 className="text-xl font-bold text-white mb-2">Booking Confirmed!</h2>
                        <p className="text-slate-400 text-sm mb-1">{service.service}</p>
                        <p className="text-slate-400 text-sm mb-1">{service.hospital}</p>
                        <p className="text-cyan-400 font-semibold mt-2">{selectedSlot}</p>
                        <button
                            onClick={onClose}
                            className="mt-6 bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-bold px-6 py-2.5 rounded-xl transition"
                        >
                            Done
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <h2 className="text-lg font-bold text-white">{service.service}</h2>
                                <p className="text-slate-400 text-sm">{service.hospital} · ₹{service.price}</p>
                            </div>
                            <button onClick={onClose} className="text-slate-500 hover:text-white text-xl">✕</button>
                        </div>

                        <p className="text-sm text-slate-400 mb-3">Select a time slot:</p>

                        <div className="grid grid-cols-3 gap-2 mb-5">
                            {slots.map((slot) => (
                                <button
                                    key={slot.time}
                                    disabled={slot.full}
                                    onClick={() => setSelectedSlot(slot.time)}
                                    className={`py-2 rounded-xl text-xs font-semibold border transition
                    ${slot.full
                                            ? 'border-white/5 text-slate-600 cursor-not-allowed bg-slate-900/50'
                                            : selectedSlot === slot.time
                                                ? 'bg-cyan-400 text-slate-900 border-cyan-400'
                                                : 'border-white/10 text-slate-300 hover:border-cyan-400/50'
                                        }`}
                                >
                                    {slot.full ? `${slot.time} Full` : slot.time}
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={handleConfirm}
                            className="w-full bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-bold py-3 rounded-xl transition"
                        >
                            Confirm & Pay ₹{service.price}
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}

// ── HOME PAGE ──────────────────────────────────────────
function Home() {
    const navigate = useNavigate()

    // STATE
    const [services, setServices] = useState([])  // starts empty
    const [loading, setLoading] = useState(true)  // shows spinner
    const [error, setError] = useState(null)  // stores error message
    const [query, setQuery] = useState('')
    const [sortBy, setSortBy] = useState('default')
    const [booking, setBooking] = useState(null)

    // useEffect — runs once when Home component loads
    // fetches real data from our backend API
    useEffect(() => {
        fetch('/api/services')
            .then((res) => {
                if (!res.ok) throw new Error('Failed to fetch')
                return res.json()
            })
            .then((data) => {
                setServices(data)   // store data in state
                setLoading(false)   // hide spinner
            })
            .catch((err) => {
                setError(err.message)
                setLoading(false)
            })
    }, []) // ← empty array = run only once on mount
    // console.log('services data:', services)
    // Filter + sort (same as before)
    let filtered = services.filter((s) =>
        s.service.toLowerCase().includes(query.toLowerCase()) ||
        s.hospital.toLowerCase().includes(query.toLowerCase())
    )

    if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price)
    if (sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating)

    return (
        <div className="bg-[#0f172a] min-h-screen">
            <Navbar />

            {booking && (
                <BookingModal
                    service={booking}
                    onClose={() => setBooking(null)}
                />
            )}

            {/* ── HERO ── */}
            <section className="min-h-[90vh] flex items-center justify-center px-4 pt-16">
                <div className="text-center max-w-3xl w-full">

                    <div className="inline-block bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
                        🏥 Trusted by 50,000+ patients across India
                    </div>

                    <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
                        Compare Hospital Prices,
                        <span className="text-cyan-400"> Save More.</span>
                    </h1>

                    <p className="text-slate-400 text-lg md:text-xl mb-8">
                        Find the best price for X-Ray, MRI, blood tests & more —
                        from trusted hospitals near you.
                    </p>

                    <div className="bg-slate-800 border border-white/10 rounded-2xl p-3 flex flex-col md:flex-row gap-3">
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="🔍  Search service (e.g. X-Ray, MRI)"
                            className="flex-1 px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 text-sm"
                        />
                        <input
                            type="text"
                            placeholder="📍  Enter your city"
                            className="flex-1 px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 text-sm"
                        />
                        <button className="bg-cyan-400 hover:bg-cyan-300 text-slate-900 px-8 py-3 rounded-xl font-bold transition duration-200">
                            Search
                        </button>
                    </div>

                    <div className="flex flex-wrap justify-center gap-3 mt-6">
                        {["X-Ray", "MRI", "Blood Test", "ECG", "CT Scan", "Ultrasound"].map((item) => (
                            <span
                                key={item}
                                onClick={() => setQuery(item)}
                                className="bg-white/5 hover:bg-cyan-400/10 hover:text-cyan-400 text-slate-400 border border-white/10 hover:border-cyan-400/30 text-sm px-4 py-1.5 rounded-full cursor-pointer transition duration-200"
                            >
                                {item}
                            </span>
                        ))}
                    </div>

                </div>
            </section>

            {/* ── LISTINGS ── */}
            <section className="py-16 px-4 border-t border-white/5">
                <div className="max-w-6xl mx-auto">

                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-2xl font-extrabold text-white">Available Services Near You</h2>
                            <p className="text-slate-500 text-sm mt-1">{filtered.length} results found in Bhopal</p>
                        </div>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="bg-slate-800 border border-white/10 text-slate-400 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                        >
                            <option value="default">Sort by: Relevance</option>
                            <option value="price-asc">Price: Low → High</option>
                            <option value="price-desc">Price: High → Low</option>
                            <option value="rating">Best Rated</option>
                        </select>
                    </div>

                    {/* Loading state */}
                    {loading && (
                        <div className="text-center py-20">
                            <div className="text-5xl mb-4 animate-spin">⚙️</div>
                            <p className="text-slate-400">Loading services...</p>
                        </div>
                    )}

                    {/* Error state */}
                    {error && (
                        <div className="text-center py-20">
                            <div className="text-5xl mb-4">❌</div>
                            <p className="text-slate-400">Failed to load services.</p>
                            <p className="text-slate-600 text-sm mt-1">{error}</p>
                        </div>
                    )}

                    {/* No results */}
                    {!loading && !error && filtered.length === 0 && (
                        <div className="text-center py-20 text-slate-500">
                            <div className="text-5xl mb-4">🔍</div>
                            <p className="text-lg">No services found for "<span className="text-slate-300">{query}</span>"</p>
                            <button onClick={() => setQuery('')} className="mt-4 text-cyan-400 text-sm hover:underline">
                                Clear search
                            </button>
                        </div>
                    )}

                    {/* Cards */}
                    {!loading && !error && filtered.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filtered.map((item) => (
                                <ServiceCard
                                    key={item.id}
                                    data={item}
                                    onBook={(data) => setBooking(data)}
                                    onNavigate={(id) => navigate(`/hospital/${id}`)}
                                />
                            ))}
                        </div>
                    )}

                </div>
            </section>

        </div>
    )
}

export default Home