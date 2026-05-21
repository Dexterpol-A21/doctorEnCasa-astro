import React from "react";
import Stack from './Stack';
import { IconCheck } from "@tabler/icons-react";

const mobileCardsData = [
  {
    id: 3,
    title: "Procedimientos", // Changed to match desktop
    description: "Aplicación de tratamientos y cuidados.",
    price: "Variable",
    pricePrefix: "",
    priceSuffix: "",
    priceColor: "text-dark",
    checksColor: "text-emerald-600",
    features: [
        "Inyecciones",
        "Curaciones",
        "Suturas",
        "Certificados",
        "Lavados óticos"
    ],
    buttonText: "Cotizar",
    buttonLink: "https://wa.me/525646719162?text=Hola,%20quisiera%20cotizar%20un%20procedimiento",
    buttonClass: "bg-white text-dark",
    note: "Depende del insumo"
  },
  {
    id: 2,
    title: "Video Consulta",
    description: "Atención médica rápida a distancia.",
    price: "300",
    pricePrefix: "$",
    priceSuffix: "MXN",
    priceColor: "text-accent",
    checksColor: "text-accent",
    features: [
      "Atención remota inmediata",
      "Receta digital válida",
      "Orientación experta",
      "Ideal para seguimientos",
      "Ahorro de traslados"
    ],
    buttonText: "Iniciar Video Llamada",
    buttonLink: "https://wa.me/525646719162?text=Hola,%20quisiera%20agendar%20una%20video%20consulta",
    buttonClass: "bg-accent text-white",
    note: "Espacio reservado" // Used for alignment in desktop, maybe hide in mobile or keep for consistency
  },
  {
    id: 1,
    title: "Consulta a Domicilio",
    description: "Atención médica completa sin salir de casa.",
    price: "600",
    pricePrefix: "$",
    priceSuffix: "MXN",
    priceColor: "text-primary",
    checksColor: "text-primary",
    features: [
      "Valoración completa",
      "Oximetría (Saturación)",
      "Nivel de azúcar (Glucosa)",
      "Diagnóstico y Receta",
      "Plan de tratamiento"
    ],
    buttonText: "Agendar Ahora",
    buttonLink: "https://wa.me/525646719162?text=Hola,%20quisiera%20agendar%20una%20consulta%20a%20domicilio",
    buttonClass: "bg-primary text-white",
    note: "Varía de $600 a $800."
  }
];

export function MobilePricingStack() {
    const stackCards = mobileCardsData.map((card) => (
         <div key={card.id} className="w-full h-full bg-white relative border-2 border-dark rounded-xl p-6 shadow-brutal flex flex-col overflow-hidden">
            <div>
                <div className="text-3xl font-bold font-heading text-dark leading-tight">
                    {card.title}
                </div>
                
                <p className="text-slate-500 text-sm mt-2 font-medium max-w-[95%]">
                    {card.description}
                </p>
                
                <div className="w-full mt-4 mb-4">
                    <div className={`text-5xl font-bold ${card.priceColor} flex items-start`}>
                        {card.pricePrefix && <span className="text-3xl mt-2">{card.pricePrefix}</span>}
                        {card.price}
                        {card.priceSuffix && <span className="text-sm font-bold text-slate-500 mt-6 ml-1">{card.priceSuffix}</span>}
                    </div>
                    {/* Hide note if it's the placeholder, otherwise show */}
                    <p className={`text-xs text-slate-400 mt-1 ${card.note.includes('Espacio') ? 'opacity-0' : ''}`}>
                        *{card.note}
                    </p>
                </div>

                <ul className="text-slate-700 font-medium space-y-2.5 w-full text-left">
                    {card.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3">
                        <IconCheck className={`w-6 h-6 flex-shrink-0 ${card.checksColor}`} /> 
                        <span className="text-sm border-b border-transparent">{feature}</span>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="w-full mt-auto mb-2">
                <a
                    href={card.buttonLink}
                    className={`w-full inline-flex items-center justify-center px-6 py-4 text-lg font-bold border-2 border-dark shadow-brutal active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all duration-150 rounded-lg text-center ${card.buttonClass}`}
                >
                    {card.buttonText}
                </a>
            </div>
        </div>
    ));

  return (
    <div className="flex justify-center items-center w-full pb-6 pt-2">
        <div className="w-[90vw] max-w-[360px] aspect-[36/52]">
            <Stack
                randomRotation={true}
                sensitivity={150}
                sendToBackOnClick={true}
                cards={stackCards}
                autoplay={false}
            />
        </div>
    </div>
  );
}
