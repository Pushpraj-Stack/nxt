// components/SignInModal.js
'use client';
import { useState } from 'react';
import { X, Eye, Lock, Smartphone, Mail, Chrome, Twitter, Send } from 'lucide-react';

export default function SignInModal({ isOpen, onClose }) {
    const [activeTab, setActiveTab] = useState('password');

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
            {/* Modal Box */}
            <div className="bg-[#1c1e22] w-full max-w-[450px] rounded-2xl overflow-hidden shadow-2xl relative border border-gray-800">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 text-gray-400 hover:text-white transition-colors"
                >
                    <X size={20} />
                </button>

                <div className="p-6 pt-10">
                    <h2 className="text-xl font-bold text-white mb-6">Sign In</h2>

                    {/* Tabs: Password / One-time Code */}
                    <div className="flex bg-[#2d3035] p-1 rounded-xl mb-6">
                        <button
                            onClick={() => setActiveTab('password')}
                            className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'password' ? 'bg-[#3a3f45] text-white' : 'text-gray-400'}`}
                        >
                            <Lock size={16} /> Password
                        </button>
                        <button
                            onClick={() => setActiveTab('otp')}
                            className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'otp' ? 'bg-[#3a3f45] text-white' : 'text-gray-400'}`}
                        >
                            <Smartphone size={16} /> One-time Code
                        </button>
                    </div>

                    {/* Form Fields */}
                    <div className="space-y-4">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Email / Phone Number / Username"
                                className="w-full bg-[#17181b] border border-gray-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-green-500 transition-all"
                            />
                        </div>

                        <div className="relative">
                            <input
                                type="password"
                                placeholder="Password"
                                className="w-full bg-[#17181b] border border-gray-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-green-500 transition-all"
                            />
                            <Eye className="absolute right-4 top-3.5 text-gray-500 cursor-pointer" size={18} />
                        </div>

                        <button className="text-xs text-gray-400 font-bold hover:text-white transition-colors w-full text-right">
                            Forgot your password?
                        </button>

                        {/* Sign In Button */}
                        <button className="w-full bg-[#00e701] hover:bg-green-500 text-black font-black py-4 rounded-xl transition-all shadow-[0_0_15px_rgba(0,231,1,0.2)]">
                            Sign In
                        </button>
                    </div>

                    {/* Social Logins */}
                    <div className="mt-8">
                        <div className="relative flex items-center justify-center mb-6">
                            <div className="border-t border-gray-800 w-full"></div>
                            <span className="bg-[#1c1e22] px-4 text-[10px] text-gray-500 uppercase font-bold absolute">Log in directly with</span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 mb-6">
                            <button className="bg-[#2d3035] hover:bg-gray-700 text-white text-xs font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all">
                                Cwallet
                            </button>
                            <button className="bg-[#2d3035] hover:bg-gray-700 text-white text-xs font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all">
                                Sign in with passkey
                            </button>
                        </div>

                        {/* Icons Row */}
                        <div className="flex justify-center gap-2 overflow-x-auto pb-2">
                            {['google', 'twitter', 'telegram', 'metamask', 'walletconnect', 'line', 'steam'].map((icon) => (
                                <div key={icon} className="bg-[#2d3035] p-2.5 rounded-lg cursor-pointer hover:bg-gray-700 transition-all border border-gray-800">
                                    <div className="w-5 h-5 bg-gray-500 rounded-sm"></div> {/* Placeholder for icons */}
                                </div>
                            ))}
                        </div>
                    </div>

                    <p className="text-center text-sm text-gray-400 mt-8">
                        New to BC.GAME? <span className="text-green-500 font-bold cursor-pointer hover:underline">Create account</span>
                    </p>
                </div>
            </div>
        </div>
    );
}