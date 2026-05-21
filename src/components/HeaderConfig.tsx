import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavbarLogo,
  NavbarButton,
} from "./ui/resizable-navbar";
import { useState } from "react";

export function HeaderConfig() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Inicio", link: "/" },
    { name: "Servicios", link: "#services" },
    { name: "Nosotros", link: "#about" },
    { name: "Contacto", link: "#contact" },
  ];

  return (
    <Navbar className="top-4">
      <NavBody>
        <div className="flex items-center gap-4">
          <NavbarLogo />
          <NavItems items={navItems} /> {/* Desktop menu */}
        </div>
        <div className="flex gap-2">
          <NavbarButton variant="secondary" onClick={() => window.location.href = "tel:+5255555555"}>
            Llamar
          </NavbarButton>
          <NavbarButton variant="primary" href="#schedule">
            Agendar Cita
          </NavbarButton>
        </div>
      </NavBody>

      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo />
          <MobileNavToggle isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
        </MobileNavHeader>
        <MobileNavMenu isOpen={isOpen} onClose={() => setIsOpen(false)}>
          {navItems.map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              className="block w-full px-4 py-2 text-lg font-medium text-gray-700 hover:bg-gray-50 rounded-md"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </a>
          ))}
          <div className="flex flex-col gap-2 mt-4 p-4 w-full border-t border-gray-100">
             <NavbarButton variant="secondary" className="w-full" onClick={() => window.location.href = "tel:+5255555555"}>
                Llamar Ahora
             </NavbarButton>
             <NavbarButton variant="primary" className="w-full" href="#schedule">
                Agendar
             </NavbarButton>
          </div>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}
