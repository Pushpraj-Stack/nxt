"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import ReactLenis from "lenis/react";
import React, { useRef } from "react";
import { cn } from "@/lib/utils";

// --- Character Variations ---

const CharacterV1 = ({ char, index, centerIndex, scrollYProgress }) => {
    const isSpace = char === " ";
    const distanceFromCenter = index - centerIndex;

    const x = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 50, 0]);
    const rotateX = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 50, 0]);

    return (
        <motion.span
            className={cn("inline-block text-orange-500", isSpace && "w-4")}
            style={{ x, rotateX }}
        >
            {char}
        </motion.span>
    );
};

const CharacterV2 = ({ char, index, centerIndex, scrollYProgress }) => {
    const isSpace = char === " ";
    const distanceFromCenter = index - centerIndex;

    const x = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 50, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [0.75, 1]);
    const y = useTransform(scrollYProgress, [0, 0.5], [Math.abs(distanceFromCenter) * 50, 0]);

    return (
        <motion.img
            src={char}
            alt="tech-icon"
            className={cn("inline-block size-16 object-contain", isSpace && "w-4")}
            style={{
                x,
                scale,
                y,
                transformOrigin: "center",
            }}
        />
    );
};

const CharacterV3 = ({ char, index, centerIndex, scrollYProgress }) => {
    const isSpace = char === " ";
    const distanceFromCenter = index - centerIndex;

    const x = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 90, 0]);
    const rotate = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 50, 0]);
    const y = useTransform(scrollYProgress, [0, 0.5], [-Math.abs(distanceFromCenter) * 20, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [0.75, 1]);

    return (
        <motion.img
            src={char}
            alt="tech-icon"
            className={cn("inline-block size-16 object-contain", isSpace && "w-4")}
            style={{
                x,
                rotate,
                y,
                scale,
                transformOrigin: "center",
            }}
        />
    );
};

// --- Main Component ---

const Skiper31 = () => {
    const targetRef = useRef(null);
    const targetRef2 = useRef(null);
    const targetRef3 = useRef(null);

    const { scrollYProgress } = useScroll({ target: targetRef });
    const { scrollYProgress: scrollYProgress2 } = useScroll({ target: targetRef2 });
    const { scrollYProgress: scrollYProgress3 } = useScroll({ target: targetRef3 });

    const text = "see more from gxuri";
    const characters = text.split("");
    const centerIndex = Math.floor(characters.length / 2);

    const macIcon = [
        "/mac/Discord.png",
        "/mac/figma.png",
        "/mac/Framer.png",
        "/mac/Github.png",
        "/mac/Monog.png",
        "/mac/notion.png",
        "/mac/Pieces.png",
        "/mac/Postman.png",
        "/mac/vsCode.png",
    ];
    const iconCenterIndex = Math.floor(macIcon.length / 2);

    return (
        <ReactLenis root>
            <main className="w-full bg-white">
                {/* Instruction Header */}
                <div className="fixed top-22 left-1/2 z-10 grid -translate-x-1/2 content-start justify-items-center gap-6 text-center text-black">
                    <span className="relative max-w-[12ch] text-xs uppercase leading-tight opacity-40 after:absolute after:left-1/2 after:top-full after:h-16 after:w-px after:bg-gradient-to-b after:from-[#f5f4f3] after:to-black after:content-['']">
                        Scroll to see more
                    </span>
                </div>

                {/* Section 1: Text Animation */}
                <div
                    ref={targetRef}
                    className="relative flex h-[210vh] items-center justify-center overflow-hidden bg-[#f5f4f3]"
                >
                    <div className="w-full max-w-4xl text-center text-6xl font-bold uppercase tracking-tighter text-black" style={{ perspective: "500px" }}>
                        {characters.map((char, index) => (
                            <CharacterV1
                                key={index}
                                char={char}
                                index={index}
                                centerIndex={centerIndex}
                                scrollYProgress={scrollYProgress}
                            />
                        ))}
                    </div>
                </div>

                {/* Section 2: Icon Animation V2 */}
                <div
                    ref={targetRef2}
                    className="relative -mt-[100vh] flex h-[210vh] flex-col items-center justify-center gap-8 overflow-hidden bg-[#f5f4f3]"
                >
                    <div className="flex items-center justify-center gap-3 text-2xl font-medium tracking-tight text-black">
                        <Bracket className="h-12 text-black" />
                        <span>integrate with your fav tech stack</span>
                        <Bracket className="h-12 scale-x-[-1] text-black" />
                    </div>
                    <div className="flex w-full max-w-4xl items-center justify-center gap-4">
                        {macIcon.map((icon, index) => (
                            <CharacterV2
                                key={index}
                                char={icon}
                                index={index}
                                centerIndex={iconCenterIndex}
                                scrollYProgress={scrollYProgress2}
                            />
                        ))}
                    </div>
                </div>

                {/* Section 3: Icon Animation V3 */}
                <div
                    ref={targetRef3}
                    className="relative -mt-[95vh] flex h-[210vh] flex-col items-center justify-center gap-8 overflow-hidden bg-[#f5f4f3]"
                >
                    <div className="flex items-center justify-center gap-3 text-2xl font-medium tracking-tight text-black">
                        <Bracket className="h-12 text-black" />
                        <span>explore endless possibilities</span>
                        <Bracket className="h-12 scale-x-[-1] text-black" />
                    </div>
                    <div className="flex w-full max-w-5xl items-center justify-center gap-2" style={{ perspective: "500px" }}>
                        {macIcon.map((icon, index) => (
                            <CharacterV3
                                key={index}
                                char={icon}
                                index={index}
                                centerIndex={iconCenterIndex}
                                scrollYProgress={scrollYProgress3}
                            />
                        ))}
                    </div>
                </div>
            </main>
        </ReactLenis>
    );
};

const Bracket = ({ className }) => (
    <svg viewBox="0 0 27 78" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
        <path
            fill="currentColor"
            d="M26.52 77.21h-5.75c-6.83 0-12.38-5.56-12.38-12.38V48.38C8.39 43.76 4.63 40 .01 40v-4c4.62 0 8.38-3.76 8.38-8.38V12.4C8.38 5.56 13.94 0 20.77 0h5.75v4h-5.75c-4.62 0-8.38 3.76-8.38 8.38V27.6c0 4.34-2.25 8.17-5.64 10.38 3.39 2.21 5.64 6.04 5.64 10.38v16.45c0 4.62 3.76 8.38 8.38 8.38h5.75v4.02Z"
        />
    </svg>
);

export { CharacterV1, CharacterV2, CharacterV3, Skiper31 };