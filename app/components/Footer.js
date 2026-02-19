// components/Footer.js
import { Twitter, Send, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
    const footerData = {
        Casino: ["Casino Home", "Slots", "Live Casino", "New Releases"],
        Sports: ["Sports Home", "Live", "Rules", "Insights"],
        Support: ["VIP Club", "Affiliate", "Support", "Live Support"],
        Legal: ["Terms of Service", "Privacy Policy", "Responsible Gambling"]
    };

    return (
        <footer className="bg-[#1c1e22] text-[#91949a] pt-12 pb-6 px-6 border-t border-gray-800">
            <div className="max-w-7xl mx-auto">
                {/* Links Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
                    {Object.entries(footerData).map(([title, links]) => (
                        <div key={title}>
                            <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">{title}</h4>
                            <ul className="space-y-2 text-sm">
                                {links.map(link => (
                                    <li key={link} className="hover:text-green-500 cursor-pointer transition-colors">{link}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Social & Language Section */}
                <div className="flex flex-col md:flex-row justify-between items-center py-8 border-t border-gray-800 gap-6">
                    <div className="flex gap-4">
                        <Twitter size={20} className="hover:text-white cursor-pointer" />
                        <Send size={20} className="hover:text-white cursor-pointer" />
                        <Facebook size={20} className="hover:text-white cursor-pointer" />
                        <Instagram size={20} className="hover:text-white cursor-pointer" />
                    </div>

                    <div className="text-center md:text-right">
                        <div className="text-xl font-bold text-gray-600 italic">BC.GAME</div>
                        <p className="text-[10px] mt-2">© 2026 BC.GAME ALL RIGHTS RESERVED.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}