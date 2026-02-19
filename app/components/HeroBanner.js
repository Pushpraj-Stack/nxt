// components/HeroBanner.js
export default function HeroBanner() {
    return (
        <div className="h-[300px] w-full md:h-[500px] overflow-hidden flex items-center">
            {/* 
            <div className="flex-1 z-10 text-center md:text-left">
                <h1 className="text-3xl md:text-5xl font-black text-white italic tracking-tighter mb-4">
                    Stay Untamed
                </h1>
                <div className="bg-[#1c1e22]/80 backdrop-blur-md p-6 rounded-xl border border-gray-700 inline-block mb-6">
                    <p className="text-gray-300 font-bold mb-1">Sign Up & Get</p>
                    <h2 className="text-2xl md:text-4xl font-black text-white">
                        UP TO <span className="text-[#00e701]">$20,000.00</span>
                    </h2>
                    <p className="text-gray-400 text-sm">in Casino or Sports</p>
                </div>
                <br />
                <button className="bg-[#00e701] hover:bg-green-500 text-black font-black px-12 py-4 rounded-xl transition-all uppercase tracking-widest text-lg">
                    Join Now
                </button>
            </div>
Left Content */}

            {/* Right Content: Players Image */}
            <div className="">
                <img
                    src="/images/PUSHPRAJ.png"
                    alt="Players"
                    className="object-contain w-full h-full drop-shadow-2xl"
                />
            </div>
        </div>
    );
}