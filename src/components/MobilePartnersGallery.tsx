import CircularGallery from './CircularGallery';

const partners = [
  { text: 'GNP Seguros' },
  { text: 'AXA' },
  { text: 'MetLife' },
  { text: 'Mapfre' },
  { text: 'Qualitas' },
  { text: 'Seguros Monterrey' },
  { text: 'Allianz' },
  { text: 'Zurich' }
];

export function MobilePartnersGallery() {
  return (
    <div className="h-[400px] w-full bg-slate-900 rounded-xl overflow-hidden relative">
      <div className="absolute top-4 left-0 right-0 text-center z-10">
        <h3 className="text-white font-bold text-xl">Aceptamos Seguros</h3>
        <p className="text-slate-400 text-sm">Gastos Médicos Mayores</p>
      </div>
      <CircularGallery 
        items={partners} 
        bend={2} 
        textColor="#ffffff" 
        borderRadius={0.05}
        font="bold 40px sans-serif"
      />
    </div>
  );
}