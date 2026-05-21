import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { GoArrowUpRight, GoArrowRight } from 'react-icons/go';
import { IconMenu2, IconX } from "@tabler/icons-react";
import { TbVaccine, TbStethoscope, TbUsers, TbMessageCircle } from "react-icons/tb";
import { cn } from '../lib/utils'; // Assuming this utility exists, based on previous files

interface CardNavProps {
  logo: string;
  logoAlt?: string;
  items: {
    label: string;
    bgColor: string;
    textColor: string;
    links: {
      label: string;
      href: string; // Changed from missing href in user example to href
      ariaLabel?: string;
    }[];
  }[];
  className?: string;
  ease?: string;
  baseColor?: string;
  menuColor?: string;
  buttonBgColor?: string;
  buttonTextColor?: string;
}

const CardNav = ({
  logo,
  logoAlt = 'Logo',
  items,
  className = '',
  ease = 'power3.out',
  baseColor = '#fff',
  menuColor,
  buttonBgColor, // We might ignore this if we use our specific style
  buttonTextColor // Same here
}: CardNavProps) => {
  const [isHamburgerOpen, setIsHamburgerOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const calculateHeight = () => {
    const navEl = navRef.current;
    if (!navEl) return 300;

    const contentEl = navEl.querySelector('.card-nav-content') as HTMLElement;
    if (contentEl) {
      const wasVisible = contentEl.style.visibility;
      const wasPointerEvents = contentEl.style.pointerEvents;
      const wasPosition = contentEl.style.position;
      const wasHeight = contentEl.style.height;

      contentEl.style.visibility = 'visible';
      contentEl.style.pointerEvents = 'auto';
      contentEl.style.position = 'static';
      contentEl.style.height = 'auto';

      // Force reflow
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      contentEl.offsetHeight;

      const topBar = 60;
      const contentHeight = contentEl.scrollHeight;

      contentEl.style.visibility = wasVisible;
      contentEl.style.pointerEvents = wasPointerEvents;
      contentEl.style.position = wasPosition;
      contentEl.style.height = wasHeight;

      return topBar + contentHeight;
    }
    return 300;
  };

  const createTimeline = () => {
    const navEl = navRef.current;
    if (!navEl) return null;

    gsap.set(navEl, { height: 60, overflow: 'hidden' });
    gsap.set(cardsRef.current, { y: 50, opacity: 0 });

    const tl = gsap.timeline({ paused: true });

    tl.to(navEl, {
      height: calculateHeight,
      duration: 0.4,
      ease
    });

    tl.to(cardsRef.current, { y: 0, opacity: 1, duration: 0.4, ease, stagger: 0.08 }, '-=0.1');

    return tl;
  };

  useLayoutEffect(() => {
    const tl = createTimeline();
    tlRef.current = tl;

    return () => {
      tl?.kill();
      tlRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ease, items]);

  useLayoutEffect(() => {
    const handleResize = () => {
      if (!tlRef.current) return;

      if (isExpanded) {
        const newHeight = calculateHeight();
        gsap.set(navRef.current, { height: newHeight });

        tlRef.current.kill();
        const newTl = createTimeline();
        if (newTl) {
          newTl.progress(1);
          tlRef.current = newTl;
        }
      } else {
        tlRef.current.kill(); // Just reset if closed
        const newTl = createTimeline();
        if (newTl) {
          tlRef.current = newTl;
        }
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isExpanded]);

  const openMenu = () => {
    if (window.innerWidth < 768) return; // Prevent hover open on mobile
    const tl = tlRef.current;
    if (!tl || isExpanded) return;
    setIsHamburgerOpen(true);
    setIsExpanded(true);
    tl.play();
  };

  const closeMenu = () => {
    const tl = tlRef.current;
    if (!tl || !isExpanded) return;
    setIsHamburgerOpen(false);
    tl.eventCallback('onReverseComplete', () => setIsExpanded(false));
    tl.reverse();
  };

  const toggleMenu = () => {
    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  const setCardRef = (i: number) => (el: HTMLDivElement | null) => {
    // if (el) cardsRef.current[i] = el;
    cardsRef.current[i] = el;
  };

  const [activeMobileTab, setActiveMobileTab] = useState<number | null>(null);

  // Icons for mobile bottom nav (mapped by index)
  const mobileIcons = [TbVaccine, TbStethoscope, TbUsers, TbMessageCircle];

  // Brutalist button styles from previous context
  const buttonClasses = "hidden md:inline-flex items-center justify-center px-6 py-2 text-sm font-bold border-2 border-dark shadow-brutal hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all duration-150 cursor-pointer text-center whitespace-nowrap bg-primary text-white";

  return (
    <>
    <div
      className={`card-nav-container fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-[1000px] z-[999] ${className}`}
      onMouseEnter={openMenu}
      onMouseLeave={closeMenu}
    >
      <nav
        ref={navRef}
        className={`card-nav ${isExpanded ? 'open' : ''} block h-[60px] p-0 rounded-brutal shadow-brutal border-2 border-dark relative overflow-hidden will-change-[height]`}
        style={{ backgroundColor: baseColor }}
      >
        <div className="card-nav-top absolute inset-x-0 top-0 h-[60px] flex items-center justify-between p-2 pl-[1.1rem] z-[2]">
            {/* Hamburger (Desktop Only) */}
          <div
            className={`hamburger-menu ${isHamburgerOpen ? 'open' : ''} group h-full hidden md:flex flex-col items-center justify-center cursor-pointer order-2 md:order-none`}
            style={{ width: '40px' }} // Give it a bit of width for hit area
            onClick={toggleMenu}
            role="button"
            aria-label={isExpanded ? 'Close menu' : 'Open menu'}
            tabIndex={0}
            // style={{ color: menuColor || '#000' }}
          >
            <div className="relative w-[30px] h-[20px] flex flex-col justify-between">
              <span 
                className={`w-full h-[3px] bg-dark rounded-full transition-all duration-300 ease-in-out origin-center ${
                  isHamburgerOpen ? 'translate-y-[8.5px]' : ''
                }`} 
              />
              <span 
                className={`w-full h-[3px] bg-dark rounded-full transition-all duration-300 ease-in-out ${
                  isHamburgerOpen ? 'opacity-0' : 'opacity-100'
                }`} 
              />
              <span 
                className={`w-full h-[3px] bg-dark rounded-full transition-all duration-300 ease-in-out origin-center ${
                  isHamburgerOpen ? '-translate-y-[8.5px]' : ''
                }`} 
              />
              {/* Fake minus line that appears when collapsed to ensure perfect visual */}
              <span 
                 className={`absolute top-1/2 left-0 w-full h-[3px] bg-dark rounded-full -translate-y-1/2 transition-opacity duration-300 ${isHamburgerOpen ? 'opacity-100' : 'opacity-0'}`}
              />
            </div>
          </div>

          {/* Logo */}
          <a href="/" className="logo-container flex items-center md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 order-1 md:order-none hover:opacity-80 transition-opacity justify-center w-full md:w-auto">
            <img src={logo} alt={logoAlt} width="40" height="40" className="logo h-[40px] w-auto" />
            <span className="font-heading font-bold text-xl ml-2 text-primary">DoctorenCasa</span>
          </a>

          {/* Call to Action Button */}
          <a
            href="https://wa.me/525646719162?text=Hola,%20quisiera%20agendar%20una%20cita%20a%20domicilio" 
            className={buttonClasses}
          >
            Agendar Cita
          </a>
        </div>

        {/* Content */}
        <div
          className={`card-nav-content absolute left-0 right-0 top-[60px] bottom-0 p-4 flex flex-col items-stretch gap-4 justify-start z-[1] ${
            isExpanded ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
          } md:flex-row md:items-stretch md:gap-[12px] bg-white`}
          aria-hidden={!isExpanded}
        >
          {(items || []).slice(0, 4).map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="nav-card select-none relative flex flex-col gap-2 p-[20px] rounded-brutal border-2 border-dark shadow-brutal-sm min-w-0 flex-[1_1_auto] h-auto min-h-[60px] md:h-full md:min-h-0 md:flex-[1_1_0%]"
              ref={setCardRef(idx)}
              style={{ backgroundColor: item.bgColor, color: item.textColor }}
            >
              <div className="nav-card-label font-bold font-heading tracking-tight text-[24px] md:text-[28px]">
                {item.label}
              </div>
              <div className="nav-card-links mt-1 flex flex-col gap-[8px]">
                {item.links?.map((lnk, i) => (
                  <a
                    key={`${lnk.label}-${i}`}
                    className="nav-card-link group inline-flex items-center gap-[6px] no-underline cursor-pointer text-[16px] md:text-[18px] font-medium"
                    href={lnk.href}
                    aria-label={lnk.ariaLabel}
                  >
                    <GoArrowUpRight className="nav-card-link-icon shrink-0 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
                    {lnk.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </div>

    {/* Mobile Bottom Nav */}
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-[999] px-2 pb-2">
      
      {/* Backdrop for click-outside closing */}
      {activeMobileTab !== null && (
        <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-[2px] z-[-1]" 
            onClick={() => setActiveMobileTab(null)}
        />
      )}

      {/* Overlay for Active Tab Content */}
      {activeMobileTab !== null && (
        <div 
            className="absolute bottom-full left-0 right-0 mx-2 mb-2 p-5 rounded-brutal border-2 border-dark shadow-brutal overflow-hidden animate-in slide-in-from-bottom-4 fade-in duration-200"
            style={{ backgroundColor: items[activeMobileTab].bgColor, color: items[activeMobileTab].textColor }}
        >
            <div className="flex justify-between items-center mb-4 border-b-2 border-black pb-2">
                <h3 className="font-heading font-black text-2xl tracking-tight">{items[activeMobileTab].label}</h3>
                {/* Close button removed as requested */}
            </div>
            <div className="flex flex-col">
              {items[activeMobileTab].links.map((link, i) => (
                  <a 
                    key={i} 
                    href={link.href} 
                    className="group font-bold text-xl flex items-center gap-3 py-4 border-b-2 border-black/10 last:border-b-0 active:bg-black/5 transition-all"
                    onClick={() => setActiveMobileTab(null)}
                  >
                        <GoArrowRight size={24} className="transition-transform duration-300 group-active:translate-x-2" /> 
                        {link.label}
                  </a>
              ))}
            </div>
        </div>
      )}

      {/* Tab Bar */}
      <div className="bg-white border-2 border-dark rounded-brutal shadow-brutal flex overflow-hidden h-[65px] relative z-10">
          {items.slice(0, 4).map((item, idx) => {
              const Icon = mobileIcons[idx] || TbStethoscope; // Fallback icon
              return (
                <button
                    key={idx}
                    onClick={() => setActiveMobileTab(activeMobileTab === idx ? null : idx)}
                    className={`flex-1 flex flex-col items-center justify-center gap-1 border-r-2 last:border-r-0 transition-all duration-200 relative group overflow-hidden ${activeMobileTab === idx ? 'bg-slate-100' : 'bg-white'}`}
                    style={{ borderColor: '#0f172a' }}
                >
                    {/* Active Indicator */}
                    {activeMobileTab === idx && (
                        <div 
                            className="absolute top-0 inset-x-0 h-1" 
                            style={{ backgroundColor: item.label === 'Nosotros' ? item.textColor : item.bgColor }}
                        />
                    )}
                    
                    <div 
                        className={`w-7 h-7 rounded-md border-2 border-dark flex items-center justify-center shadow-sm transition-transform duration-200 ${activeMobileTab === idx ? 'scale-110 rotate-3' : 'group-hover:scale-110'}`}
                        style={{ backgroundColor: item.bgColor, color: item.textColor }}
                    >
                        <Icon size={16} strokeWidth={2.5} />
                    </div>
                    <span 
                        className={`text-[9px] font-black uppercase tracking-tight leading-none max-w-[90%] truncate transition-colors ${activeMobileTab === idx ? 'text-dark' : 'text-slate-500'}`}
                    >
                        {item.label}
                    </span>
                </button>
              );
          })}
      </div>
    </div>
    </>
  );
};

export default CardNav;
