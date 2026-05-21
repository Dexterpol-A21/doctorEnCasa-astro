import React from "react";
import { CardContainer, CardBody, CardItem } from "./ui/3d-card";
import { IconCheck } from "@tabler/icons-react";

export function PricingCards() {
  return (
    <div className="flex flex-col lg:flex-row flex-wrap gap-10 justify-center items-center">
      {/* Card 1: Consulta a Domicilio */}
      <CardContainer className="inter-var">
        <CardBody className="bg-white relative group/card border-2 border-dark hover:shadow-2xl hover:shadow-primary/[0.2] w-auto sm:w-[24rem] h-auto rounded-xl p-8 shadow-brutal transition-all duration-300">
          <CardItem
            translateZ="50"
            className="text-2xl font-bold font-heading text-dark"
          >
            Consulta a Domicilio
          </CardItem>
          
          <CardItem
            as="p"
            translateZ="60"
            className="text-slate-500 text-sm max-w-sm mt-2 font-medium"
          >
            Atención médica completa sin salir de casa.
          </CardItem>
          
          <CardItem translateZ="80" className="w-full mt-6 mb-6">
             <div className="text-5xl font-bold text-primary flex items-start">
              <span className="text-3xl mt-2">$</span>600
              <span className="text-sm font-bold text-slate-500 mt-6 ml-1">MXN</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">*Varía de $600 a $800 según distancia.</p>
          </CardItem>

          <CardItem translateZ="40" className="w-full">
            <ul className="text-slate-700 font-medium space-y-3 w-full text-left">
              <li className="flex items-center gap-2">
                <IconCheck className="text-primary w-5 h-5 flex-shrink-0" /> Valoración completa
              </li>
              <li className="flex items-center gap-2">
                <IconCheck className="text-primary w-5 h-5 flex-shrink-0" /> Oximetría (Saturación)
              </li>
              <li className="flex items-center gap-2">
                <IconCheck className="text-primary w-5 h-5 flex-shrink-0" /> Nivel de azúcar (Glucosa)
              </li>
              <li className="flex items-center gap-2">
                <IconCheck className="text-primary w-5 h-5 flex-shrink-0" /> Diagnóstico y Receta
              </li>
              <li className="flex items-center gap-2">
                <IconCheck className="text-primary w-5 h-5 flex-shrink-0" /> Plan de tratamiento
              </li>
            </ul>
          </CardItem>
          
          <div className="flex justify-center items-center mt-10 w-full">
            <CardItem
              translateZ={60}
              as="a"
              href="https://wa.me/525646719162?text=Hola,%20quisiera%20agendar%20una%20consulta%20a%20domicilio"
              className="w-full inline-flex items-center justify-center px-8 py-3 text-base font-bold text-white bg-primary border-2 border-dark shadow-brutal hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-150 rounded-lg text-center"
            >
              Agendar Ahora
            </CardItem>
          </div>
        </CardBody>
      </CardContainer>

      {/* Card 2: Video Consulta */}
      <CardContainer className="inter-var">
        <CardBody className="bg-white relative group/card border-2 border-dark hover:shadow-2xl hover:shadow-accent/[0.2] w-auto sm:w-[24rem] h-auto rounded-xl p-8 shadow-brutal transition-all duration-300">
          <CardItem
            translateZ="50"
            className="text-2xl font-bold font-heading text-dark"
          >
            Video Consulta
          </CardItem>
          
          <CardItem
            as="p"
            translateZ="60"
            className="text-slate-500 text-sm max-w-sm mt-2 font-medium"
          >
            Atención médica rápida a distancia.
          </CardItem>
          
          <CardItem translateZ="80" className="w-full mt-6 mb-6">
             <div className="text-5xl font-bold text-accent flex items-start">
              <span className="text-3xl mt-2">$</span>300
              <span className="text-sm font-bold text-slate-500 mt-6 ml-1">MXN</span>
            </div>
             <p className="text-xs text-slate-400 mt-1 opacity-0 select-none">*Espacio reservado para alineación</p>
          </CardItem>

          <CardItem translateZ="40" className="w-full">
            <ul className="text-slate-700 font-medium space-y-3 w-full text-left">
              <li className="flex items-center gap-2">
                <IconCheck className="text-accent w-5 h-5 flex-shrink-0" /> Atención remota inmediata
              </li>
              <li className="flex items-center gap-2">
                <IconCheck className="text-accent w-5 h-5 flex-shrink-0" /> Receta digital válida
              </li>
               <li className="flex items-center gap-2">
                <IconCheck className="text-accent w-5 h-5 flex-shrink-0" /> Orientación experta
              </li>
              <li className="flex items-center gap-2">
                <IconCheck className="text-accent w-5 h-5 flex-shrink-0" /> Ideal para seguimientos
              </li>
               <li className="flex items-center gap-2">
                <IconCheck className="text-accent w-5 h-5 flex-shrink-0" /> Ahorro de traslados
              </li>
            </ul>
          </CardItem>
          
          <div className="flex justify-center items-center mt-10 w-full">
            <CardItem
              translateZ={60}
              as="a"
              href="https://wa.me/525646719162?text=Hola,%20quisiera%20agendar%20una%20video%20consulta"
              className="w-full inline-flex items-center justify-center px-8 py-3 text-base font-bold text-white bg-accent border-2 border-dark shadow-brutal hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-150 rounded-lg text-center"
            >
              Iniciar Video Llamada
            </CardItem>
          </div>
        </CardBody>
      </CardContainer>

      {/* Card 3: Procedimientos */}
      <CardContainer className="inter-var">
        <CardBody className="bg-white relative group/card border-2 border-dark hover:shadow-2xl hover:shadow-emerald-500/[0.2] w-auto sm:w-[24rem] h-auto rounded-xl p-8 shadow-brutal transition-all duration-300">
          <CardItem
            translateZ="50"
            className="text-2xl font-bold font-heading text-dark"
          >
            Procedimientos
          </CardItem>
          
          <CardItem
            as="p"
            translateZ="60"
            className="text-slate-500 text-sm max-w-sm mt-2 font-medium"
          >
            Aplicación de tratamientos y cuidados.
          </CardItem>
          
          <CardItem translateZ="80" className="w-full mt-6 mb-6">
             <div className="text-5xl font-bold text-dark flex items-start">
              Variable
            </div>
            <p className="text-xs text-slate-400 mt-1">*Depende del insumo y complejidad</p>
          </CardItem>

          <CardItem translateZ="40" className="w-full">
            <ul className="text-slate-700 font-medium space-y-3 w-full text-left">
              <li className="flex items-center gap-2">
                <IconCheck className="text-emerald-600 w-5 h-5 flex-shrink-0" /> Inyecciones
              </li>
              <li className="flex items-center gap-2">
                <IconCheck className="text-emerald-600 w-5 h-5 flex-shrink-0" /> Curaciones
              </li>
              <li className="flex items-center gap-2">
                <IconCheck className="text-emerald-600 w-5 h-5 flex-shrink-0" /> Suturas
              </li>
              <li className="flex items-center gap-2">
                <IconCheck className="text-emerald-600 w-5 h-5 flex-shrink-0" /> Certificados
              </li>
              <li className="flex items-center gap-2">
                <IconCheck className="text-emerald-600 w-5 h-5 flex-shrink-0" /> Lavados óticos
              </li>
            </ul>
          </CardItem>
          
          <div className="flex justify-center items-center mt-10 w-full">
            <CardItem
              translateZ={60}
              as="a"
              href="https://wa.me/525646719162?text=Hola,%20quisiera%20cotizar%20un%20procedimiento"
              className="w-full inline-flex items-center justify-center px-8 py-3 text-base font-bold text-dark bg-white border-2 border-dark shadow-brutal hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-150 rounded-lg text-center"
            >
              Cotizar
            </CardItem>
          </div>
        </CardBody>
      </CardContainer>
    </div>
  );
}
