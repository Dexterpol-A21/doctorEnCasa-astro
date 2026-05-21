import React from 'react';
import { cn } from '../lib/utils'; // Assuming this exists, otherwise standard template string

interface ContactCTAProps {
  title: string;
  subtitle: React.ReactNode;
  buttonText: string;
  whatsappLink: string;
  sectionClassName?: string; // For background color primarily
  cardClassName?: string; // If we want to tweak the card
  disclaimer?: React.ReactNode;
}

export const ContactCTA: React.FC<ContactCTAProps> = ({
  title,
  subtitle,
  buttonText,
  whatsappLink,
  sectionClassName = "bg-primary",
  disclaimer
}) => {
  return (
    <section className={`py-12 md:py-24 border-y-4 border-dark relative overflow-hidden ${sectionClassName}`}>
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto bg-white border-4 border-dark rounded-brutal shadow-brutal p-8 md:p-16 transform -rotate-1 hover:rotate-0 transition-transform duration-300">
          <h2 className="font-heading text-3xl md:text-5xl font-black text-dark mb-6 leading-tight">
            {title}
          </h2>
          <div className="text-xl text-slate-700 font-medium mb-10">
            {subtitle}
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-dark text-white text-xl md:text-2xl font-bold py-4 px-8 rounded-lg border-2 border-dark shadow-brutal hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all duration-200 group"
          >
            <svg className="w-8 h-8 text-green-400 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.017-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487 2.72 1.173 3.28 1.082 3.868 1.082.594-.001 1.309-.533 1.494-1.048.188-.517.188-.957.133-1.048z" />
            </svg>
            {buttonText}
          </a>

          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-500 font-bold opacity-80">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Agendar Cita • Atención profesional</span>
          </div>
        </div>

        {disclaimer && (
          <div className="mt-12 text-xs text-dark/70 max-w-4xl mx-auto text-justify leading-relaxed font-medium mix-blend-multiply">
            {disclaimer}
          </div>
        )}
      </div>
    </section>
  );
};
