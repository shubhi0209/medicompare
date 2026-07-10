function Navbar() {
    return (
        <nav className="bg-[#0f172a] border-b border-white/10 sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo */}
                <div className="text-2xl font-extrabold text-white tracking-tight">
                    Medi<span className="text-cyan-200">Compare</span>

                </div>

                {/* Nav Links */}
                <div className="hidden md:flex gap-8 text-white font-medium text-sm">
                    <a href="#" className="hover:text-cyan-200 transition duration-200 border-b-2 border-transparent hover:border-cyan-200 pb-0.5">
                        Home
                    </a>
                    <a href="#" className="hover:text-cyan-200 transition duration-200 border-b-2 border-transparent hover:border-cyan-200 pb-0.5">
                        Services
                    </a>
                    <a href="#" className="hover:text-cyan-200 transition duration-200 border-b-2 border-transparent hover:border-cyan-200 pb-0.5">
                        Hospitals
                    </a>
                    <a href="#" className="hover:text-cyan-200 transition duration-200 border-b-2 border-transparent hover:border-cyan-200 pb-0.5">
                        About
                    </a>
                </div>

                {/* Right side buttons */}
                <div className="flex items-center gap-3">
                    <button className="text-white text-sm font-medium hover:text-cyan-200 transition duration-200">
                        Log In
                    </button>
                    <button className="bg-white text-blue-600 px-4 py-2 rounded-full text-sm font-bold hover:bg-cyan-100 transition duration-200 shadow-md">
                        Sign Up Free
                    </button>
                </div>

            </div>
        </nav>
    )
}

export default Navbar