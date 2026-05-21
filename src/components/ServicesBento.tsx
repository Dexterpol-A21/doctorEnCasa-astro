import React from "react";
import {
  TbStethoscope,
  TbActivity,
  TbVaccine,
  TbFileDescription,
  TbBandage,
  TbCertificate
} from "react-icons/tb";
import { cn } from "../lib/utils";
import SpotlightCard from "./SpotlightCard";
import Carousel from "./Carousel";

// Note: Ensure these match src/data/services.ts slugs exactly
const services = [
  {
    title: "Consulta General",
    slug: "/servicios/consulta-general",
    description: "Evaluación médica completa en la comodidad de tu hogar con diagnóstico preciso y plan de tratamiento personalizado.",
    icon: <TbStethoscope className="w-8 h-8" />,
    className: "md:col-span-2 bg-blue-50",
    slugId: "consulta-general",
    spotlight: "rgba(59, 130, 246, 0.15)", // Blue
  },
  {
    title: "Enfermedades Crónicas",
    slug: "/servicios/control-enfermedades-cronicas",
    description: "Monitoreo y control periódico de diabetes e hipertensión sin salir de casa.",
    icon: <TbActivity className="w-8 h-8" />,
    className: "md:col-span-1 bg-rose-50",
    slugId: "control-enfermedades-cronicas",
    spotlight: "rgba(244, 63, 94, 0.15)", // Rose/Red for heart/activity
  },
  {
    title: "Inyecciones",
    slug: "/servicios/inyecciones-a-domicilio",
    description: "Aplicación de medicamentos con material estéril.",
    icon: <TbVaccine className="w-8 h-8" />,
    className: "md:col-span-1 bg-sky-50",
    slugId: "inyecciones-a-domicilio",
    spotlight: "rgba(14, 165, 233, 0.15)", // Sky Blue for sterile/clean
  },
  {
    title: "Recetas Médicas",
    slug: "/servicios/recetas-medicas",
    description: "Valoración médica profesional para la prescripción, renovación y ajuste detallado de tus medicamentos y tratamientos.",
    icon: <TbFileDescription className="w-8 h-8" />,
    className: "md:col-span-2 bg-emerald-50",
    slugId: "recetas-medicas",
    spotlight: "rgba(16, 185, 129, 0.15)", // Emerald
  },
  {
    title: "Post-operatorio",
    slug: "/servicios/cuidados-post-operatorios",
    description: "Curaciones de heridas quirúrgicas y retiro seguro de puntos o grapas.",
    icon: <TbBandage className="w-8 h-8" />,
    className: "md:col-span-1 bg-violet-50",
    slugId: "cuidados-post-operatorios",
    spotlight: "rgba(139, 92, 246, 0.15)", // Violet for healing
  },
  {
    title: "Certificados",
    slug: "/servicios/certificados-medicos",
    description: "Emisión de certificados médicos oficiales con validez garantizada para cualquier trámite escolar, deportivo o laboral.",
    icon: <TbCertificate className="w-8 h-8" />,
    className: "md:col-span-2 bg-amber-50",
    slugId: "certificados-medicos",
    spotlight: "rgba(245, 158, 11, 0.15)", // Amber/Gold for official docs
  },
];

const mobileDescriptions = {
  "consulta-general": "Evaluación médica completa en tu hogar con diagnóstico preciso.",
  "control-enfermedades-cronicas": "Monitoreo y control de diabetes e hipertensión en casa.",
  "inyecciones-a-domicilio": "Aplicación de medicamentos con material estéril.",
  "recetas-medicas": "Valoración profesional para prescripción y ajuste de medicamentos.",
  "cuidados-post-operatorios": "Curaciones quirúrgicas y retiro de puntos o grapas.",
  "certificados-medicos": "Certificados oficiales para trámites escolares o laborales."
};

export const MobileServicesCarousel = () => {
    const carouselItems = services.map((service, i) => ({
      id: i,
      raw: true,
      content: (
        <a
          href={service.slug}
          className={cn(
            "group relative block no-underline text-inherit h-[440px]", // Reduced height slightly to remove excess whitespace
             service.className.replace('md:col-span-1', '').replace('md:col-span-2', '')
          )}
          style={{ width: '100%' }}
        >
          <SpotlightCard
            spotlightColor={service.spotlight}
            className="h-full p-8 border-2 border-dark rounded-brutal shadow-brutal flex flex-col justify-between overflow-hidden bg-transparent"
             style={{ viewTransitionName: `card-mobile-${service.slugId}` } as React.CSSProperties}
          >
             <div 
                className="absolute top-0 right-0 p-4 opacity-5 stroke-1 text-slate-900 transform scale-150 rotate-12 z-0"
            >
              {/* Background Icon Effect - Increased size */}
              {React.cloneElement(service.icon as React.ReactElement, { className: "w-48 h-48" })}
            </div>

            <div className="relative z-10 flex-grow flex flex-col justify-start pt-2">
              <div 
                className="w-fit h-fit p-3 mb-4 rounded-md border-2 border-dark bg-white flex items-center justify-center text-primary shrink-0 shadow-sm"
              >
                {/* Icon size increased */}
                {React.cloneElement(service.icon as React.ReactElement, { className: "w-10 h-10" })}
              </div>
              <h3 
                className="font-heading text-3xl font-bold text-dark mb-3 shrink-0 leading-tight"
              >
                {service.title}
              </h3>
              <p className="text-slate-600 font-medium leading-relaxed text-lg line-clamp-4 overflow-hidden text-ellipsis">
                 {/* Increased font size to fill space */}
                {mobileDescriptions[service.slugId as keyof typeof mobileDescriptions] || service.description}
              </p>
            </div>

             <div className="relative z-10 mt-auto pt-4 border-t border-dark/10 flex items-center justify-between shrink-0">
                <span className="text-sm font-bold text-dark uppercase tracking-wide">Ver detalle</span>
                <span className="text-2xl text-dark transform group-active:translate-x-2 transition-transform">→</span>
            </div>
          </SpotlightCard>
        </a>
      )
    }));
  
    return <Carousel items={carouselItems} baseWidth={340} loop={true} />;
  }

export const ServicesBento = () => {
    // Reorder for better packing in 3-column grid
    // Row 1: Consulta (2) + Cronicas (1) = 3
    // Row 2: Inyecciones (1) + Recetas (2) = 3
    // Row 3: Post-op (1) + Certificados (2) = 3
    // original order: Consulta, Cronicas, Inyecciones, Recetas, Post-op, Certificados
    // This order works perfectly for 3-col grid.
    
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto auto-rows-fr">
      {services.map((service, idx) => (
        <a
          key={idx}
          href={service.slug}
          className={cn(
            "group relative block no-underline text-inherit",
             service.className
          )}
        >
          <SpotlightCard
            spotlightColor={service.spotlight}
            className="h-full p-6 border-2 border-dark rounded-brutal shadow-brutal transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-brutal-sm flex flex-col justify-between overflow-hidden bg-transparent"
            style={{ viewTransitionName: `card-${service.slugId}` } as React.CSSProperties}
          >
            <div 
                className="absolute top-0 right-0 p-4 opacity-5 stroke-1 text-slate-900 transform scale-150 rotate-12 transition-transform duration-500 group-hover:scale-[1.7] group-hover:rotate-6 z-0"
                style={{ viewTransitionName: `bg-icon-${service.slugId}` } as React.CSSProperties}
            >
              {/* Background Icon Effect */}
              {React.cloneElement(service.icon as React.ReactElement, { className: "w-32 h-32" })}
            </div>

            <div className="relative z-10 flex-grow">
              <div 
                className="w-12 h-12 mb-4 rounded-md border-2 border-dark bg-white flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300"
                style={{ viewTransitionName: `icon-${service.slugId}` }}
              >
                {service.icon}
              </div>
              <h3 
                className="font-heading text-2xl font-bold text-dark mb-2 group-hover:text-primary transition-colors"
                style={{ viewTransitionName: `title-${service.slugId}` }}
              >
                {service.title}
              </h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                {service.description}
              </p>
            </div>

            <div className="relative z-10 mt-6 pt-4 border-t border-dark/10 flex items-center gap-1 group-hover:gap-2 transition-all">
                <span className="text-sm font-bold text-dark uppercase tracking-wide">Ver detalle</span>
                <span className="text-xl text-dark">→</span>
            </div>
          </SpotlightCard>
        </a>
      ))}
    </div>
  );
};
