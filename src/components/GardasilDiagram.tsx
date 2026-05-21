import React, { useEffect, useState } from 'react';
import { cn } from '../lib/utils';
import { TbShieldCheck, TbGenderAgender, TbVirusOff, TbWorld } from 'react-icons/tb';

const features = [
    {
        id: 0, 
        icon: <TbShieldCheck className="w-5 h-5 md:w-4 md:h-4 text-rose-600" />, 
        color: "rose",
        bgHover: "hover:bg-rose-500",
        bgCard: "bg-rose-500",
        bgActive: "bg-rose-100",
        borderActive: "border-rose-200", 
        textHover: "group-hover:text-white",
        title: "Máxima Cobertura", 
        desc: "Única vacuna nonavalente (9 cepas)."
    },
    { 
        id: 1,
        icon: <TbVirusOff className="w-5 h-5 md:w-4 md:h-4 text-blue-600" />, 
        color: "blue",
        bgHover: "hover:bg-blue-600",
        bgCard: "bg-blue-600", 
        bgActive: "bg-blue-100",
        borderActive: "border-blue-200",
        textHover: "group-hover:text-white",
        title: "Prevención Oncológica", 
        desc: "Protege contra 90% de cánceres por VPH."
    },
    { 
        id: 2,
        icon: <TbGenderAgender className="w-5 h-5 md:w-4 md:h-4 text-purple-600" />,
        color: "purple",
        bgHover: "hover:bg-purple-600",
        bgCard: "bg-purple-600",
        bgActive: "bg-purple-100",
        borderActive: "border-purple-200",
        textHover: "group-hover:text-white",
        title: "Hombres y Mujeres", 
        desc: "Rompe la cadena de contagio en ambos."
    },
    { 
        id: 3,
        icon: <TbWorld className="w-5 h-5 md:w-4 md:h-4 text-emerald-600" />,
        color: "emerald",
        bgHover: "hover:bg-emerald-600",
        bgCard: "bg-emerald-600",
        bgActive: "bg-emerald-100",
        borderActive: "border-emerald-200",
        textHover: "group-hover:text-white",
        title: "Estándar Internacional", 
        desc: "Vacuna aplicada en EE.UU. (CDC) y OMS."
    },
];

export const GardasilDiagram = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [activeMobile, setActiveMobile] = useState(0);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <div className="relative w-full h-full flex flex-col justify-center items-center py-6 lg:py-0">
            
            {/* ================= MOBILE VIEW (Tabs/Icon Selector) ================= */}
            <div className="block lg:hidden w-full space-y-6">
                
                {/* Image centered */}
                <div className="flex justify-center mb-6">
                    <div className="w-60 h-auto relative">
                         <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>
                         <img 
                            src="/images/gardasil.png" 
                            alt="Caja Gardasil 9" 
                            className="relative z-10 drop-shadow-xl"
                        />
                    </div>
                </div>

                {/* Icons Row */}
                <div className="flex justify-center gap-4">
                    {features.map((feature, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveMobile(idx)}
                            className={cn(
                                "w-14 h-14 rounded-2xl flex items-center justify-center border-2 border-dark transition-all duration-300 shadow-[4px_4px_0px_#18181b]",
                                activeMobile === idx 
                                    ? "bg-slate-50 -translate-y-1"
                                    : "bg-white opacity-100 hover:bg-slate-50"
                            )}
                        >
                            {/* Desktop-like container for the icon inside the button */}
                            <div className={cn(
                                "w-9 h-9 rounded-full flex items-center justify-center border-2 border-dark transition-all duration-300",
                                activeMobile === idx 
                                    ? feature.bgActive // bg-rose-100 etc
                                    : "bg-white grayscale opacity-50"
                                )}>
                                {/* Force Icon color */}
                                {React.cloneElement(feature.icon as React.ReactElement, { 
                                    className: `w-5 h-5 ${activeMobile === idx ? '' : 'text-dark'}`
                                })}
                            </div>
                        </button>
                    ))}
                </div>

                {/* Active Content Card */}
                <div className="w-full relative min-h-[160px]">
                    {features.map((feature, idx) => (
                        <div 
                            key={idx}
                            className={cn(
                                "absolute inset-0 w-full transition-all duration-500 border-2 border-dark rounded-brutal shadow-brutal p-6 flex flex-col items-center text-center",
                                feature.bgCard, // Uses explicit bg-color-500
                                activeMobile === idx 
                                    ? "opacity-100 translate-x-0 rotate-0 z-10" 
                                    : "opacity-0 translate-x-8 rotate-3 z-0 pointer-events-none"
                            )}
                        >
                            {/* Icon container - White bg to contrast with Colored Card */}
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4 border-2 border-dark shadow-sm">
                                {React.cloneElement(feature.icon as React.ReactElement, { className: "w-6 h-6" })}
                            </div>

                            <h3 className="font-heading text-xl font-bold text-white mb-2 shadow-black drop-shadow-sm">
                                {feature.title}
                            </h3>
                            <p className="text-white font-medium text-base leading-relaxed drop-shadow-sm opacity-95">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>


            {/* ================= DESKTOP VIEW (Original Diagram) ================= */}
            <div className="hidden lg:grid w-full h-full lg:grid-rows-[auto_1fr_auto] items-center justify-center gap-3 relative">
            
            {/* Animated SVG Lines - Desktop Only */}
            <svg 
                className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0" 
                viewBox="0 0 100 100" 
                preserveAspectRatio="none"
            >
                <style>
                    {`
                        .line-path {
                            stroke-dasharray: 200;
                            stroke-dashoffset: 200;
                            animation: drawLine 1.5s ease-out forwards;
                        }
                        .line-path.delay-1 { animation-delay: 0.2s; }
                        .line-path.delay-2 { animation-delay: 0.4s; }
                        .line-path.delay-3 { animation-delay: 0.6s; }
                        .line-path.delay-4 { animation-delay: 0.8s; }
                        @keyframes drawLine {
                            to { stroke-dashoffset: 0; }
                        }
                    `}
                </style>
                
                {/* Top Left: Center -> Card (from center top-left to bottom of top-left card) */}
                <path 
                    d="M 50 45 Q 25 45 25 22" 
                    fill="none" 
                    stroke="#e2e8f0" 
                    strokeWidth="0.5"
                    className={cn("line-path delay-1", !isVisible && "opacity-0")}
                />
                
                {/* Top Right: Center -> Card (from center top-right to bottom of top-right card) */}
                <path 
                    d="M 50 45 Q 75 45 75 22" 
                    fill="none" 
                    stroke="#e2e8f0" 
                    strokeWidth="0.5"
                    className={cn("line-path delay-2", !isVisible && "opacity-0")}
                />
                
                {/* Bottom Left: Center -> Card (from center bottom-left to top of bottom-left card) */}
                <path 
                    d="M 50 55 Q 25 55 25 78" 
                    fill="none" 
                    stroke="#e2e8f0" 
                    strokeWidth="0.5"
                    className={cn("line-path delay-3", !isVisible && "opacity-0")}
                />
                
                {/* Bottom Right: Center -> Card (from center bottom-right to top of bottom-right card) */}
                <path 
                    d="M 50 55 Q 75 55 75 78" 
                    fill="none" 
                    stroke="#e2e8f0" 
                    strokeWidth="0.5"
                    className={cn("line-path delay-4", !isVisible && "opacity-0")}
                />
            </svg>

            {/* Top Cards */}
            <div className="w-full flex justify-between gap-6 z-20">
                <FeatureCard feature={features[0]} />
                <FeatureCard feature={features[1]} />
            </div>

            {/* Central Image */}
            <div className="relative z-10 flex justify-center items-center py-0 -my-8">
                <div className="w-64 h-auto">
                    <img 
                        src="/images/gardasil.png" 
                        alt="Caja Gardasil 9" 
                        className="relative z-10 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:scale-150 transition-transform duration-500"
                    />
                </div>
            </div>

            {/* Bottom Cards */}
            <div className="w-full flex justify-between gap-6 z-20">
                <FeatureCard feature={features[2]} />
                <FeatureCard feature={features[3]} />
            </div>
            
            </div>

        </div>
    );
};

const FeatureCard = ({ feature }: { feature: any }) => (
    <div className="w-[45%]">
        <div className={`bg-white ${feature.bgHover} p-4 rounded-xl border-2 border-dark transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[4px_4px_0px_black] active:translate-x-0 active:translate-y-0 active:rounded-xl active:shadow-none cursor-default group h-full`}>
            <div className={`w-9 h-9 opacity-100 bg-slate-50 group-hover:bg-white rounded-full flex items-center justify-center mb-2 border-2 border-dark group-hover:rotate-12 transition-transform`}>
                {feature.icon}
            </div>
            <h3 className={`font-heading text-base font-bold text-dark ${feature.textHover} mb-1 leading-tight`}>{feature.title}</h3>
            <p className={`text-slate-600 ${feature.textHover} text-xs leading-relaxed`}>{feature.desc}</p>
        </div>
    </div>
);
