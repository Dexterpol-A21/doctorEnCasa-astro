import React from "react";
import Carousel from './Carousel';
import SpotlightCard from './SpotlightCard';
import { TbStethoscope, TbVideo, TbCheck } from 'react-icons/tb';

const mobileCards = [
  {
    title: "Consulta a Domicilio",
    description: "Atención médica completa sin salir de casa.",
    icon: <TbStethoscope />,
    price: 600,
    features: ["Valoración completa", "Oximetría y Glucosa", "Diagnóstico y Receta"],
    spotlight: "rgba(16, 185, 129, 0.15)", // Emerald
    id: 1
  },
  {
    title: "Video Consulta",
    description: "Atención médica rápida a distancia.",
    icon: <TbVideo />,
    price: 300,
    features: ["Atención remota", "Receta digital", "Seguimiento"],
    spotlight: "rgba(14, 165, 233, 0.15)", // Sky Blue
    id: 2
  }
];

export function MobilePricingCarousel() {
    const carouselItems = mobileCards.map((card, i) => ({
        id: i,
        raw: true,
        content: (
            <div className="h-[440px] w-full">
                <SpotlightCard
                    spotlightColor={card.spotlight}
                    className="h-full p-8 border-2 border-dark rounded-brutal shadow-brutal flex flex-col justify-between overflow-hidden bg-white"
                >
                    <div 
                        className="absolute top-0 right-0 p-4 opacity-5 stroke-1 text-slate-900 transform scale-150 rotate-12 z-0"
                    >
                         {/* Background Icon Effect - Increased size */}
                         {React.cloneElement(card.icon as React.ReactElement, { className: "w-48 h-48" })}
                    </div>

                    <div className="relative z-10 flex-grow flex flex-col justify-start pt-2">
                         <div 
                            className="w-fit h-fit p-3 mb-4 rounded-md border-2 border-dark bg-white flex items-center justify-center text-primary shrink-0 shadow-sm"
                          >
                           {/* Icon fitted */}
                           {React.cloneElement(card.icon as React.ReactElement, { className: "w-10 h-10" })}
                         </div>
                         
                         <h3 className="font-heading text-2xl font-bold text-dark mb-2 shrink-0 leading-tight">
                            {card.title}
                         </h3>
                         
                         <div className="text-4xl font-bold text-primary flex items-start mb-4">
                            <span className="text-xl mt-1 pr-1">$</span>{card.price}
                         </div>

                         <ul className="text-sm text-slate-600 space-y-2">
                            {card.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center gap-2">
                                    <TbCheck className="w-5 h-5 text-emerald-500 shrink-0" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                         </ul>
                    </div>
                </SpotlightCard>
            </div>
        )
    }));

  return <Carousel items={carouselItems} baseWidth={340} loop={false} />;
}