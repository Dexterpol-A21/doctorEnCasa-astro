import React from "react";
import Stack from './Stack';

const professionalCardsData = [
  {
    id: 1,
    title: "Médico Titulado",
    subtitle: "Cédula Profesional",
    description: "Atención realizada exclusivamente por un profesional con estudios completos y experiencia clínica verificable. Sin estudiantes ni pasantes.",
    bgColor: "bg-indigo-50",
    iconColor: "text-indigo-600",
    subtitleColor: "text-indigo-600",
    iconPath: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
  },
  {
    id: 2,
    title: "Servicio Integral",
    subtitle: "Consulta + Procedimientos",
    description: "Capacidad resolutiva para realizar diagnósticos completos, recetas médicas, inyecciones y curaciones en una sola visita.",
    bgColor: "bg-rose-50",
    iconColor: "text-rose-500",
    subtitleColor: "text-rose-500",
    iconPath: "M3 9a2 2 0 012-2h14a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9zm5-2V5a2 2 0 012-2h4a2 2 0 012 2v2M12 12v4m-2-2h4"
  },
  {
    id: 3,
    title: "Trato Humano",
    subtitle: "Médico de Cabecera",
    description: "Recuperamos la confianza del médico de familia. Un profesional que conoce tu historial, te escucha y se preocupa por tu recuperación.",
    bgColor: "bg-emerald-50",
    iconColor: "text-emerald-600",
    subtitleColor: "text-emerald-600",
    iconPath: "M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
  }
];

export function MobileProfessionalStack() {
    const stackCards = professionalCardsData.map((card) => {
        return (
            <div 
                key={card.id} 
                className="bg-white border-2 border-dark rounded-xl shadow-brutal overflow-hidden w-full h-full flex flex-col"
            >
                <div className={`h-40 ${card.bgColor} border-b-2 border-dark flex items-center justify-center relative flex-shrink-0`}>
                    <div className="p-4 bg-white rounded-full border-2 border-dark shadow-sm">
                        <svg className={`w-16 h-16 ${card.iconColor}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d={card.iconPath} />
                        </svg>
                    </div>
                </div>
                <div className="p-7 text-center flex-1 flex flex-col justify-center">
                    <h3 className="font-bold text-2xl text-slate-900 mb-2">{card.title}</h3>
                    <p className={`${card.subtitleColor} font-bold text-sm uppercase tracking-wider mb-5`}>{card.subtitle}</p>
                    <p className="text-slate-600 text-base leading-relaxed">
                        {card.description}
                    </p>
                </div>
            </div>
        );
    });

    return (
        <div className="flex justify-center items-center w-full pb-6 pt-2">
            <div className="w-[85vw] max-w-[340px] aspect-[4/5]">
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
