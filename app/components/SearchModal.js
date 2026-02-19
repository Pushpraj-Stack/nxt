// components/SearchModal.js
'use client';
import { useState } from 'react';
import { X, Search, ChevronDown, Gamepad2, Zap, Flame, LayoutGrid, Trophy, Ghost } from 'lucide-react';

export default function SearchModal({ isOpen, onClose }) {
    if (!isOpen) return null;

    const categories = [
        { name: "All Games", icon: <LayoutGrid size={16} /> },
        { name: "BC Originals", icon: <Zap size={16} /> },
        { name: "Hot Games", icon: <Flame size={16} /> },
        { name: "Slots", icon: <Gamepad2 size={16} /> },
        { name: "Live Casino", icon: <Trophy size={16} /> },
    ];

    return (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex flex-col items-center pt-4 px-4">

            {/* Top Header Section */}
            <div className="w-full max-w-5xl flex justify-between items-center mb-6">
                <div className="flex-1 text-center">
                    <h2 className="text-white font-bold text-lg">Explore</h2>
                </div>
                <button
                    onClick={onClose}
                    className="bg-[#2d3035] p-2 rounded-lg text-gray-400 hover:text-white transition-colors"
                >
                    <X size={20} />
                </button>
            </div>

            {/* Main Search Bar Container */}
            <div className="w-full max-w-4xl bg-[#1c1e22] border border-green-500/50 rounded-2xl p-1 flex items-center shadow-[0_0_20px_rgba(0,231,1,0.1)]">

                {/* Category Dropdown */}
                <button className="flex items-center gap-2 px-4 py-3 bg-[#2d3035] rounded-xl text-white text-sm font-medium hover:bg-[#3a3f45] transition-all">
                    Casino <ChevronDown size={14} />
                </button>

                {/* Search Input */}
                <div className="flex-1 flex items-center px-4 gap-3">
                    <Search className="text-gray-500" size={20} />
                    <input
                        type="text"
                        placeholder="Search your favorite games..."
                        className="w-full bg-transparent border-none outline-none text-white text-base placeholder:text-gray-600"
                        autoFocus
                    />
                </div>

                {/* Clear/Close Icon inside Input */}
                <button className="p-2 text-gray-600 hover:text-white">
                    <X size={18} />
                </button>
            </div>

            {/* Sub Categories Horizontal List */}
            <div className="w-full max-w-4xl mt-6 overflow-x-auto no-scrollbar">
                <div className="flex gap-2 pb-2">
                    {categories.map((cat, index) => (
                        <button
                            key={index}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all
                ${index === 0 ? 'bg-[#00e701] text-black' : 'bg-[#2d3035] text-gray-400 hover:text-white'}`}
                        >
                            {cat.icon} {cat.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content Area: Stay Tuned Message */}
            <div className="flex-1 flex flex-col items-center justify-center text-center mt-10">
                <div className="w-40 h-40 opacity-50 grayscale mb-6">
                    {/* Aap yahan wahi cartoon/dinosaur image daal sakte hain */}
                    <Ghost size={100} className="mx-auto text-gray-600" />
                </div>
                <h3 className="text-white text-xl font-bold italic tracking-tight">
                    Stay tuned—something's coming!
                </h3>
            </div>
        </div>
    );
}