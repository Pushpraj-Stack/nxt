// components/GameCategories.js
import Image from 'next/image';
export default function GameCategories() {
    const categories = [
        { title: "POKER", img: "/images/poker.png", icon: "🃏" },
        { title: "RACING", img: "/images/racing.png", icon: "🏇" },
        { title: "LOTTERY", img: "/images/lottery.webp", icon: "🎟️" },
        { title: "UPDOWN", img: "/images/updown.png", icon: "📊" },
        { title: "BINGO", img: "/images/bingo.webp", icon: "🎱" },
    ];

    return (
        <div className="bg-[#0f212e] p-6 text-white font-sans">
            {/* Top Section: Two Large Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {/* Casino Card */}
                <div className="bg-[#1e2329] rounded-xl p-6 flex justify-between items-center relative overflow-hidden group cursor-pointer hover:bg-[#2a2f35] transition-all">
                    <div className="z-10">
                        <h2 className="text-2xl font-black italic tracking-tighter flex items-center gap-2">
                            <span className="text-green-500 text-xl">🎲</span> CASINO
                        </h2>
                        <p className="text-gray-400 text-sm mt-2 max-w-[180px]">
                            Dive into our in-house games, live casino and slots
                        </p>
                    </div>
                    <div className="w-32 h-32 relative group-hover:scale-110 transition-transform duration-300">
                        {/* Yahan apni image ka path daalein */}
                        <img src="/images/lottery.webp" alt="Casino" className="object-contain" />
                    </div>
                </div>

                {/* Sports Card */}
                <div className="bg-[#1e2329] rounded-xl p-6 flex justify-between items-center relative overflow-hidden group cursor-pointer hover:bg-[#2a2f35] transition-all">
                    <div className="z-10">
                        <h2 className="text-2xl font-black italic tracking-tighter flex items-center gap-2">
                            <span className="text-green-500 text-xl">⚽</span> SPORTS
                        </h2>
                        <p className="text-gray-400 text-sm mt-2 max-w-[180px]">
                            Bet on Football, Cricket, NFL, eSports & over 80 sports!
                        </p>
                    </div>
                    <div className="w-32 h-32 relative group-hover:scale-110 transition-transform duration-300">
                        <img src="/images/sports_in.png" alt="Sports" className="object-contain" />
                    </div>
                </div>
            </div>

            {/* Bottom Section: 5 Small Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {categories.map((cat) => (
                    <div
                        key={cat.title}
                        className="bg-[#1e2329] rounded-lg p-3 flex flex-col items-start relative overflow-hidden h-24 group cursor-pointer hover:bg-[#2a2f35]"
                    >
                        <span className="text-xs font-bold flex items-center gap-1">
                            <span className="text-green-500">{cat.icon}</span> {cat.title}
                        </span>
                        <div className="absolute right-0 bottom-0 w-16 h-16 group-hover:scale-110 transition-transform">
                            <img src={cat.img} alt={cat.title} className="object-contain" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}