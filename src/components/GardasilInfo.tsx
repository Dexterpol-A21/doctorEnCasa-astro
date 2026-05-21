"use client";
import React from "react";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";
import { StickyScrollSection } from "./ui/sticky-scroll-reveal";
import { TbShieldCheck, TbMicroscope, TbWorld, TbHeartbeat, TbClockHour4, TbUsers } from "react-icons/tb";

const content = [
  {
    title: "Protección contra 9 cepas del VPH",
    description:
      "Gardasil 9 es la vacuna más completa disponible en el mercado. Protege contra los tipos 6, 11, 16, 18, 31, 33, 45, 52 y 58 del VPH, responsables del 90% de los casos de cáncer cervicouterino y verrugas genitales.",
    icon: <TbShieldCheck className="w-7 h-7 text-teal-500" />,
  },
  {
    title: "Respaldada por más de 15 años de investigación",
    description:
      "Aprobada por la FDA desde 2014 y avalada por la OMS, CDC y las principales instituciones de salud mundial. Los estudios clínicos han demostrado una eficacia superior al 97% en la prevención de lesiones precancerosas.",
    icon: <TbMicroscope className="w-7 h-7 text-blue-500" />,
  },
  {
    title: "Protección de larga duración con el esquema completo",
    description:
      "A diferencia de otras vacunas que requieren refuerzos frecuentes, el esquema completo de Gardasil 9 ofrece inmunidad prolongada. Los estudios de seguimiento confirman que los anticuerpos permanecen estables por años.",
    icon: <TbClockHour4 className="w-7 h-7 text-emerald-500" />,
  },
  {
    title: "Recomendada para hombres y mujeres",
    description:
      "La vacunación universal (ambos sexos) es clave para detener la transmisión del virus. En hombres previene cáncer de pene, ano y orofaríngeo, además de verrugas genitales. La inmunidad de grupo protege a toda la comunidad.",
    icon: <TbUsers className="w-7 h-7 text-purple-500" />,
  },
  {
    title: "El VPH es extremadamente común",
    description:
      "Se estima que el 80% de las personas sexualmente activas se infectarán con al menos un tipo de VPH en su vida. La mayoría no presenta síntomas, pero el virus puede permanecer latente y causar problemas años después.",
    icon: <TbHeartbeat className="w-7 h-7 text-orange-500" />,
  },
  {
    title: "México adopta estándares internacionales",
    description:
      "La Secretaría de Salud y el IMSS incluyen la vacunación VPH en el esquema nacional. Nuestro servicio utiliza vacunas importadas directamente de MSD (Merck) con cadena de frío certificada y lote rastreable.",
    icon: <TbWorld className="w-7 h-7 text-cyan-500" />,
  },
];

const colors = [
  { bg: "bg-teal-50", hoverBg: "bg-teal-100" },
  { bg: "bg-blue-50", hoverBg: "bg-blue-100" },
  { bg: "bg-emerald-50", hoverBg: "bg-emerald-100" },
  { bg: "bg-purple-50", hoverBg: "bg-purple-100" },
  { bg: "bg-orange-50", hoverBg: "bg-orange-100" },
  { bg: "bg-cyan-50", hoverBg: "bg-cyan-100" },
];

const PricingCard = () => (
  <div className="bg-white border-2 border-dark rounded-brutal shadow-brutal p-6 md:p-8 w-full relative overflow-hidden">
    <div className="absolute top-0 right-0 bg-yellow-400 text-xs font-bold px-3 py-1 border-l-2 border-b-2 border-dark">
      AHORRAS 35%
    </div>
    
    <div className="space-y-2 mb-6">
      <p className="text-slate-400 font-bold line-through text-lg">Precio Regular: $4,500 MXN</p>
      <div className="text-5xl md:text-6xl font-black text-dark flex justify-center items-start gap-1">
        <span className="text-3xl mt-2">$</span>2,950 <span className="text-xl self-end mb-2 font-bold text-slate-500">MXN</span>
      </div>
      <p className="text-emerald-600 font-bold bg-emerald-100 inline-block px-3 py-1 rounded-md text-sm border border-emerald-500">
        ¡Precio Final a Domicilio!
      </p>
    </div>
    
    <ul className="text-left space-y-3 mb-8 text-slate-700 font-medium">
      <li className="flex items-start gap-2">
        <svg className="w-5 h-5 text-green-500 mt-1 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7"></path></svg>
        <span>Incluye: Dosis <strong>Gardasil 9</strong> (Sellada)</span>
      </li>
      <li className="flex items-start gap-2">
        <svg className="w-5 h-5 text-green-500 mt-1 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7"></path></svg>
        <span>Insumos y aplicación profesional</span>
      </li>
      <li className="flex items-start gap-2">
        <svg className="w-5 h-5 text-green-500 mt-1 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7"></path></svg>
        <span>Visita a domicilio incluida (En zona)</span>
      </li>
      <li className="flex items-start gap-2">
        <svg className="w-5 h-5 text-green-500 mt-1 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7"></path></svg>
        <span>Asesoría y seguimiento post-vacunación</span>
      </li>
    </ul>

    <a 
      href="https://wa.me/525646719162?text=Hola,%20quisiera%20aprovechar%20la%20jornada%20de%20vacunaci%C3%B3n%20VPH%20por%20$2950" 
      className="block w-full py-4 text-xl font-black text-white bg-primary border-2 border-dark rounded-lg shadow-brutal hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all uppercase tracking-wide text-center"
    >
      SOLICITAR VACUNACIÓN
    </a>
    <p className="text-xs text-slate-400 mt-4 text-center">Cupo limitado de dosis por semana a este precio.</p>
  </div>
);

// Header Component for Desktop Sticky
const InfoHeader = () => (
  <div className="text-center mb-8 w-full">
    <span className="inline-block px-4 py-1 mb-4 text-xs font-black tracking-widest text-rose-600 uppercase bg-rose-100 rounded-full border-2 border-rose-200">
      Información Importante
    </span>
    <h2 className="font-heading text-3xl font-bold text-dark mb-4">
      ¿Por qué elegir Gardasil 9?
    </h2>
    <p className="text-slate-600 text-sm max-w-sm mx-auto">
      Conoce los datos científicos que respaldan la vacuna más avanzada contra el VPH.
    </p>
  </div>
);

// Hybrid Layout: ScrollStack for Mobile (md:hidden), StickyScroll for Desktop (hidden md:block)
export function GardasilInfo() {
  return (
    <>
      {/* DESKTOP LAYOUT - Original Sticky Scroll */}
      <div className="hidden md:block w-full">
        <StickyScrollSection 
          content={content} 
          stickyContent={
            <div className="w-full">
              <InfoHeader />
              <PricingCard />
            </div>
          }
        />
      </div>

      {/* MOBILE LAYOUT - Scroll Stack */}
      <div className="block md:hidden w-full relative">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header Section */}
        <div className="text-center pb-8">
          <span className="inline-block px-4 py-1 mb-4 text-xs font-black tracking-widest text-rose-600 uppercase bg-rose-100 rounded-full border-2 border-rose-200">
            Información Importante
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-black text-dark mb-6">
            ¿Por qué elegir Gardasil 9?
          </h2>
          <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto font-medium">
            La protección más completa contra el VPH respaldada por la ciencia.
          </p>
        </div>

        {/* Scroll Stack Implementation */}
        <ScrollStack 
          useWindowScroll={true} 
          itemStackDistance={30} 
          itemDistance={80} // Distance between items in flow
          stackPosition="15%"
        >
          {content.map((item, index) => {
            const color = colors[index % colors.length];
            return (
              <ScrollStackItem 
                key={index} 
                itemClassName={`scroll-stack-card border-2 border-dark rounded-brutal shadow-brutal w-full ${color.bg} p-6 md:p-8 mb-20`}
              >
                <div className="flex flex-col md:flex-row items-center md:items-start md:gap-6 text-center md:text-left w-full h-full justify-center">
                  <div className="shrink-0 mb-4 md:mb-0">
                    <div className="w-14 h-14 bg-white rounded-lg border-2 border-dark flex items-center justify-center shadow-brutal-sm">
                      {/* We clone the icon to make it bigger if needed, or just display it as is */}
                      {React.cloneElement(item.icon as React.ReactElement, { className: 'w-7 h-7' })}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl md:text-2xl font-bold text-dark font-heading leading-tight">{item.title}</h3>
                    <p className="text-slate-700 text-base md:text-lg leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollStackItem>
            );
          })}

          {/* Final Logic: Pricing Card as the last item in the stack */}
          <ScrollStackItem itemClassName="!bg-transparent !shadow-none !border-none !p-0 h-auto min-h-[500px]">
             <PricingCard />
          </ScrollStackItem>

        </ScrollStack>
      </div>
      </div>
    </>
  );
}
