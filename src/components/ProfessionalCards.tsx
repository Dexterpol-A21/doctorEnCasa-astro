import React from 'react';
import CircularGallery from './CircularGallery';

const cards = [
  {
    title: 'Médico Titulado',
    subtitle: 'Cédula Profesional',
    description: 'Atención realizada exclusivamente por un profesional con estudios completos y experiencia clínica verificable. Sin estudiantes ni pasantes.',
    color: 'indigo',
    icon: (
      <svg className="w-16 h-16 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    title: 'Servicio Integral',
    subtitle: 'Consulta + Procedimientos',
    description: 'Capacidad resolutiva para realizar diagnósticos completos, recetas médicas, inyecciones y curaciones en una sola visita.',
    color: 'rose',
    icon: (
      <svg className="w-16 h-16 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h14a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9zm5-2V5a2 2 0 012-2h4a2 2 0 012 2v2M12 12v4m-2-2h4" />
      </svg>
    )
  },
  {
    title: 'Trato Humano',
    subtitle: 'Médico de Cabecera',
    description: 'Recuperamos la confianza del médico de familia. Un profesional que conoce tu historial, te escucha y se preocupa por tu recuperación.',
    color: 'emerald',
    icon: (
      <svg className="w-16 h-16 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  }
];

// Function to convert card to data URL
function cardToDataURL(card: typeof cards[0]): Promise<string> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 500;
    const ctx = canvas.getContext('2d')!;

    // Background
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Border
    ctx.strokeStyle = '#212529';
    ctx.lineWidth = 4;
    ctx.strokeRect(0, 0, canvas.width, canvas.height);

    // Top colored section
    const bgColors = {
      indigo: '#eef2ff',
      rose: '#fff1f2',
      emerald: '#ecfdf5'
    };
    ctx.fillStyle = bgColors[card.color as keyof typeof bgColors];
    ctx.fillRect(0, 0, canvas.width, 192);
    
    // Border between sections
    ctx.strokeStyle = '#212529';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 192);
    ctx.lineTo(canvas.width, 192);
    ctx.stroke();

    // Icon circle background
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(canvas.width / 2, 96, 48, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#212529';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Icon (simplified as a checkmark for indigo, flask for rose, smile for emerald)
    const iconColors = {
      indigo: '#4f46e5',
      rose: '#f43f5e',
      emerald: '#059669'
    };
    ctx.strokeStyle = iconColors[card.color as keyof typeof iconColors];
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    if (card.color === 'indigo') {
      // Checkmark
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2 - 20, 96);
      ctx.lineTo(canvas.width / 2 - 8, 108);
      ctx.lineTo(canvas.width / 2 + 20, 84);
      ctx.stroke();
    } else if (card.color === 'rose') {
      // Flask
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2 - 15, 70);
      ctx.lineTo(canvas.width / 2 - 15, 85);
      ctx.lineTo(canvas.width / 2 - 20, 110);
      ctx.lineTo(canvas.width / 2 + 20, 110);
      ctx.lineTo(canvas.width / 2 + 15, 85);
      ctx.lineTo(canvas.width / 2 + 15, 70);
      ctx.stroke();
    } else {
      // Smile
      ctx.beginPath();
      ctx.arc(canvas.width / 2, 96, 30, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = iconColors.emerald;
      ctx.beginPath();
      ctx.arc(canvas.width / 2 - 10, 88, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(canvas.width / 2 + 10, 88, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(canvas.width / 2, 96, 15, 0.2, Math.PI - 0.2);
      ctx.stroke();
    }

    // Title
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 28px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(card.title, canvas.width / 2, 240);

    // Subtitle
    const subtitleColors = {
      indigo: '#4f46e5',
      rose: '#f43f5e',
      emerald: '#059669'
    };
    ctx.fillStyle = subtitleColors[card.color as keyof typeof subtitleColors];
    ctx.font = 'bold 14px Arial, sans-serif';
    ctx.fillText(card.subtitle.toUpperCase(), canvas.width / 2, 268);

    // Description
    ctx.fillStyle = '#475569';
    ctx.font = '16px Arial, sans-serif';
    ctx.textAlign = 'center';
    
    // Word wrap
    const words = card.description.split(' ');
    let line = '';
    let y = 300;
    const maxWidth = 340;
    const lineHeight = 24;

    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i] + ' ';
      const metrics = ctx.measureText(testLine);
      
      if (metrics.width > maxWidth && i > 0) {
        ctx.fillText(line, canvas.width / 2, y);
        line = words[i] + ' ';
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, canvas.width / 2, y);

    resolve(canvas.toDataURL('image/png'));
  });
}

export default function ProfessionalCards() {
  const [items, setItems] = React.useState<Array<{ image: string; text: string }>>([]);

  React.useEffect(() => {
    const loadCards = async () => {
      const loadedItems = await Promise.all(
        cards.map(async (card) => ({
          image: await cardToDataURL(card),
          text: card.title
        }))
      );
      setItems(loadedItems);
    };
    loadCards();
  }, []);

  if (items.length === 0) {
    return (
      <div className="w-full h-[400px] flex items-center justify-center">
        <div className="text-slate-500">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="w-full h-[400px]">
      <CircularGallery 
        items={items}
        bend={3}
        textColor="#212529"
        borderRadius={0.05}
        font="bold 24px Arial, sans-serif"
        scrollSpeed={2}
        scrollEase={0.05}
      />
    </div>
  );
}
