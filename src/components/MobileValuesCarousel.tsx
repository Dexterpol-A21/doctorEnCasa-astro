import React from "react";
import Carousel from "./Carousel";

const values = [
  {
    id: 1,
    title: "Empatía",
    description: "Tratamos a cada paciente como si fuera de nuestra propia familia, con paciencia y comprensión.",
    iconPath: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
    bgColor: "bg-indigo-50",
    iconColor: "text-indigo-600",
    accentColor: "bg-indigo-200",
    rotation: "rotate-12"
  },
  {
    id: 2,
    title: "Excelencia",
    description: "Nos mantenemos actualizados con las mejores prácticas médicas y protocolos de salud.",
    iconPath: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
    bgColor: "bg-rose-50",
    iconColor: "text-rose-600",
    accentColor: "bg-rose-200",
    rotation: "-rotate-12"
  },
  {
    id: 3,
    title: "Integridad",
    description: "Honestidad en nuestros diagnósticos y transparencia en nuestros precios.",
    iconPath: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    bgColor: "bg-emerald-50",
    iconColor: "text-emerald-600",
    accentColor: "bg-emerald-200",
    rotation: "rotate-12"
  },
  {
    id: 4,
    title: "Rapidez",
    description: "Entendemos que la salud no espera, por eso optimizamos nuestros tiempos de respuesta.",
    iconPath: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
    bgColor: "bg-orange-50",
    iconColor: "text-orange-600",
    accentColor: "bg-orange-200",
    rotation: "-rotate-12"
  }
];

export function MobileValuesCarousel() {
  const carouselItems = values.map((value) => ({
    id: value.id,
    raw: true,
    content: (
      <div 
        key={value.id}
        className={`${value.bgColor} border-2 border-dark rounded-t-xl rounded-bl-xl rounded-br-[3rem] p-8 shadow-brutal h-full flex flex-col justify-between relative group`}
        style={{ width: '100%', minHeight: '240px' }}
      >
        <div>
          <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-100 transition-opacity">
            <svg className={`w-12 h-12 ${value.iconColor} transform ${value.rotation}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d={value.iconPath}></path>
            </svg>
          </div>
          <h3 className="font-bold text-2xl mb-4 text-dark font-heading">{value.title}</h3>
          <p className="text-slate-700 text-base leading-relaxed">{value.description}</p>
        </div>
        <div className="mt-5 flex justify-end">
          <span className={`block w-10 h-1.5 ${value.accentColor} rounded-full`}></span>
        </div>
      </div>
    )
  }));

  return <Carousel items={carouselItems} baseWidth={340} loop={true} />;
}
