import CardNav from './CardNav';
import React from 'react';

const items = [
  {
    label: "Campaña VPH",
    bgColor: "#f43f5e", // Rose-500
    textColor: "#fff",
    links: [
      { label: "Oferta Gardasil 9", href: "/vacunacion-gardasil", ariaLabel: "Oferta especial de vacunación" },
      { label: "Ventajas", href: "/vacunacion-gardasil#ventajas", ariaLabel: "Ventajas de la vacuna" }
    ]
  },
  {
    label: "Servicios",
    bgColor: "#005691",
    textColor: "#fff",
    links: [
      { label: "Ver Todos", href: "/servicios", ariaLabel: "Ver todos los servicios" },
      { label: "Ver Precios", href: "/precios", ariaLabel: "Ver precios" }
    ]
  },
  {
    label: "Nosotros",  
    bgColor: "#f8fafc",
    textColor: "#0f172a",
    links: [
      { label: "Quiénes Somos", href: "/nosotros", ariaLabel: "Sobre nosotros" },
      { label: "Valores", href: "/nosotros#team", ariaLabel: "Nuestros valores" }
    ]
  },
  {
    label: "Contacto",
    bgColor: "#0f172a", 
    textColor: "#fff",
    links: [
      { label: "WhatsApp", href: "/contacto", ariaLabel: "Contactar por WhatsApp" },
      { label: "Ubicación", href: "/contacto#location", ariaLabel: "Ver mapa" }
    ]
  }
];

export function HeaderCardNav() {
  return (
    <CardNav
      logo="/images/soloLogosinfondo-color.svg"
      logoAlt="Doctor en Casa"
      items={items}
      baseColor="#ffffff"
      menuColor="#0f172a"
      buttonBgColor="#005691"
      buttonTextColor="#ffffff"
      ease="power3.out"
    />
  );
}
