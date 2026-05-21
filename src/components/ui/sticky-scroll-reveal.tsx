"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "../../utils/cn";

export const StickyScrollSection = ({
  content,
  stickyContent,
  contentClassName,
}: {
  content: {
    title: string;
    description: string;
    icon?: React.ReactNode;
  }[];
  stickyContent?: React.ReactNode;
  contentClassName?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={containerRef} className="relative">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left: Scrolling Content */}
        <div className="space-y-8 flex flex-col items-center lg:items-end w-full">
          {content.map((item, index) => (
            <div key={index} className="w-full max-w-md">
              <ContentCard
                item={item}
                index={index}
                total={content.length}
                scrollProgress={scrollYProgress}
              />
            </div>
          ))}
        </div>

        {/* Right: Sticky Card */}
        <div className="hidden lg:flex lg:flex-col lg:items-center">
          <div className={cn("sticky top-28 w-full max-w-md", contentClassName)}>
            {stickyContent}
          </div>
        </div>
      </div>

      {/* Mobile: Fixed CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 p-4 bg-white/95 backdrop-blur border-t-2 border-dark">
        <a 
          href="https://wa.me/525646719162?text=Hola,%20quisiera%20aprovechar%20la%20jornada%20de%20vacunaci%C3%B3n%20VPH%20por%20$2950" 
          className="flex items-center justify-center gap-3 w-full py-3 text-lg font-black text-white bg-primary border-2 border-dark rounded-lg shadow-brutal-sm"
        >
          <span>AGENDAR - $2,950</span>
        </a>
      </div>
    </div>
  );
};

const ContentCard = ({ 
  item, 
  index,
  total,
  scrollProgress 
}: { 
  item: { title: string; description: string; icon?: React.ReactNode };
  index: number;
  total: number;
  scrollProgress: any;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center center"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1, 1]); // Changed to always 1 for debugging/reliability
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

  const colors = [
    { bg: "bg-teal-50", hoverBg: "hover:bg-teal-100", border: "border-teal-200", icon: "text-teal-500" },
    { bg: "bg-blue-50", hoverBg: "hover:bg-blue-100", border: "border-blue-200", icon: "text-blue-500" },
    { bg: "bg-emerald-50", hoverBg: "hover:bg-emerald-100", border: "border-emerald-200", icon: "text-emerald-500" },
    { bg: "bg-purple-50", hoverBg: "hover:bg-purple-100", border: "border-purple-200", icon: "text-purple-500" },
    { bg: "bg-orange-50", hoverBg: "hover:bg-orange-100", border: "border-orange-200", icon: "text-orange-500" },
    { bg: "bg-cyan-50", hoverBg: "hover:bg-cyan-100", border: "border-cyan-200", icon: "text-cyan-500" },
  ];

  const color = colors[index % colors.length];

  return (
    <motion.div
      ref={cardRef}
      style={{ opacity, scale }}
      className="relative"
    >
      <motion.div
        whileHover={{ 
          x: -4, 
          y: -4,
          boxShadow: "8px 8px 0px 0px #18181b",
          transition: { type: "spring", stiffness: 400, damping: 12 } 
        }}
        className={cn(
          "p-6 md:p-8 rounded-brutal border-2 border-dark shadow-brutal cursor-default bg-white",
          color.bg,
          color.hoverBg
        )}
      >
        <div className="flex items-start gap-4">
          {item.icon && (
            <div className={cn(
              "p-3 rounded-lg bg-white border-2 border-dark shadow-brutal-sm shrink-0",
            )}>
              {item.icon}
            </div>
          )}
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-dark font-heading mb-3">
              {item.title}
            </h3>
            <p className="text-slate-700 leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

