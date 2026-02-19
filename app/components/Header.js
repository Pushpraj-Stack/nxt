// components/Header.js
'use client';
import { useState } from 'react';
import SignInModal from './SignInModal';
import SignupModal from './SignupModal';
import SearchModal from './SearchModal';
import { Search, MessageSquare, Globe } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
    const [isSignInOpen, setIsSignInOpen] = useState(false);
    const [isSignUpOpen, setIsSignUpOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    return (
        <header className="flex items-center justify-between px-4 py-2 bg-[#1c1e22] sticky top-0 z-50">
            {/* Left: Logo */}
            <div className="flex items-center">
                <Link href="http://localhost:3000">
                    <div className="text-xl font-black text-white tracking-tighter">
                        BLOODY<span className="text-green-500">LEGENDS</span>
                    </div>
                </Link>
            </div>

            {/* Right: Icons & Buttons */}
            <div className="flex items-center gap-2">
                {/* Search Icon Button */}
                <button onClick={() => setIsSearchOpen(true)} className="p-2 hover:bg-gray-700 rounded-lg text-gray-400">
                    <Search size={20} />
                </button>

                <SearchModal
                    isOpen={isSearchOpen}
                    onClose={() => setIsSearchOpen(false)}
                />

                {/* Auth Buttons */}


                <button onClick={() => setIsSignInOpen(true)} className="px-4 py-2 text-sm font-bold text-white hover:text-gray-300">
                    Sign In
                </button>

                <SignInModal
                    isOpen={isSignInOpen}
                    onClose={() => setIsSignInOpen(false)}
                />

                <button onClick={() => setIsSignUpOpen(true)} className="px-5 py-2 bg-[#00e701] hover:bg-green-500 text-black text-sm font-bold rounded-md transition-colors">
                    Sign Up
                </button>

                <SignupModal
                    isOpen={isSignUpOpen}
                    onClose={() => setIsSignUpOpen(false)}
                />

                {/* Extra Icons */}
                <button className="p-2 bg-[#2d3035] hover:bg-gray-700 rounded-lg text-gray-400 ml-2">
                    <MessageSquare size={20} />
                </button>
                <button className="p-2 bg-[#2d3035] hover:bg-gray-700 rounded-lg text-gray-400">
                    <Globe size={20} />
                </button>
            </div>
        </header >
    );
}