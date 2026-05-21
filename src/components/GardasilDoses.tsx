import React, { useState } from 'react';
import Stepper, { Step } from './ui/Stepper';

export default function GardasilDoses() {
  const [activeTab, setActiveTab] = useState<'kids' | 'adults'>('adults');
  const [resetKey, setResetKey] = useState(0);

  const handleCompletion = () => {
    // Optional: Auto reset after a delay or show a confimration
    setTimeout(() => {
        setResetKey(prev => prev + 1);
    }, 2000);
  };
  
  return (
    <div className="w-full">
      {/* Tab Selectors */}
      <div className="flex justify-center mb-10 gap-6">
          <button 
            onClick={() => { setActiveTab('kids'); setResetKey(k => k+1); }}
            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all border-2 border-dark cursor-pointer 
                shadow-[4px_4px_0px_0px_rgba(33,37,41,1)] 
                hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(33,37,41,1)] 
                active:translate-y-[4px] active:shadow-none
                ${activeTab === 'kids' 
                    ? 'bg-rose-500 text-white translate-y-[2px] shadow-[2px_2px_0px_0px_rgba(33,37,41,1)]' 
                    : 'bg-white text-dark'}`}
          >
            9 a 14 años
          </button>
          <button 
            onClick={() => { setActiveTab('adults'); setResetKey(k => k+1); }}
            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all border-2 border-dark cursor-pointer
                shadow-[4px_4px_0px_0px_rgba(33,37,41,1)] 
                hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(33,37,41,1)] 
                active:translate-y-[4px] active:shadow-none
                ${activeTab === 'adults' 
                    ? 'bg-rose-500 text-white translate-y-[2px] shadow-[2px_2px_0px_0px_rgba(33,37,41,1)]' 
                    : 'bg-white text-dark'}`}
          >
            15+ años
          </button>
      </div>

      <div className="max-w-4xl mx-auto">
      {activeTab === 'adults' ? (
        <Stepper
          key={`adults-${resetKey}`}
          initialStep={1}
          onFinalStepCompleted={handleCompletion}
          backButtonText="Anterior"
          nextButtonText="Siguiente"
          completeButtonText="Reiniciar"
        >
          <Step>
            <div className="flex flex-col md:flex-row items-center gap-8 py-4 min-h-[160px]">
              <div className="flex-1 text-center md:text-left">
                <span className="text-rose-600 font-black tracking-wider text-xs uppercase mb-2 block">Dosis Inicial</span>
                <h3 className="text-3xl font-bold text-dark mb-4">El día que eliges</h3>
                <p className="text-slate-600 font-medium leading-relaxed">
                  Tu primera cita marca el comienzo de una protección duradera. Se aplica una inyección intramuscular, generalmente en el brazo.
                </p>
              </div>
            </div>
          </Step>
          <Step>
            <div className="flex flex-col md:flex-row items-center gap-8 py-4 min-h-[160px]">
               <div className="flex-1 text-center md:text-left">
               <span className="text-rose-600 font-black tracking-wider text-xs uppercase mb-2 block">Segunda Dosis</span>
               <h3 className="text-3xl font-bold text-dark mb-4">2 meses después</h3>
               <p className="text-slate-600 font-medium leading-relaxed">
                 Esta dosis es vital para potenciar la respuesta de tu sistema inmune. Es importante aplicarla en el tiempo recomendado.
               </p>
            </div>
            </div>
          </Step>
          <Step>
             <div className="flex flex-col md:flex-row items-center gap-8 py-4 min-h-[160px]">
               <div className="flex-1 text-center md:text-left">
               <span className="text-rose-600 font-black tracking-wider text-xs uppercase mb-2 block">Tercera Dosis</span>
               <h3 className="text-3xl font-bold text-dark mb-4">6 meses después</h3>
               <p className="text-slate-600 font-medium leading-relaxed">
                 La última dosis consolida la memoria inmunológica, asegurando protección a largo plazo contra el VPH.
               </p>
            </div>
            </div>
          </Step>
          <Step>
             <div className="flex flex-col justify-center items-center min-h-[160px] text-center">
               <h3 className="text-3xl font-bold text-dark mb-4">¡Esquema Completo!</h3>
               <p className="text-slate-600 font-medium max-w-lg mx-auto leading-relaxed">
                 Felicidades, has completado tu esquema de vacunación. Ahora cuentas con la máxima protección disponible contra el VPH.
               </p>
            </div>
          </Step>
        </Stepper>
      ) : (
        <Stepper
          key={`kids-${resetKey}`}
          initialStep={1}
          onFinalStepCompleted={handleCompletion}
          backButtonText="Anterior"
          nextButtonText="Siguiente"
          completeButtonText="Reiniciar"
        >
          <Step>
            <div className="flex flex-col md:flex-row items-center gap-8 py-4 min-h-[160px]">
              <div className="flex-1 text-center md:text-left">
                <span className="text-rose-600 font-black tracking-wider text-xs uppercase mb-2 block">Dosis Inicial</span>
                <h3 className="text-3xl font-bold text-dark mb-4">Primera Visita</h3>
                <p className="text-slate-600 font-medium leading-relaxed">
                  Para niños y niñas de 9 a 14 años, el sistema inmune responde mejor, por lo que se requieren menos dosis.
                </p>
              </div>
            </div>
          </Step>
          <Step>
            <div className="flex flex-col md:flex-row items-center gap-8 py-4 min-h-[160px]">
               <div className="flex-1 text-center md:text-left">
               <span className="text-rose-600 font-black tracking-wider text-xs uppercase mb-2 block">Segunda Dosis</span>
               <h3 className="text-3xl font-bold text-dark mb-4">6 a 12 meses después</h3>
               <p className="text-slate-600 font-medium leading-relaxed">
                 Con solo una dosis de refuerzo, se completa el esquema para este grupo de edad. ¡Protección total más simple!
               </p>
            </div>
            </div>
          </Step>
          <Step>
             <div className="flex flex-col justify-center items-center min-h-[160px] text-center">
               <h3 className="text-3xl font-bold text-dark mb-4">¡Esquema Completo!</h3>
               <p className="text-slate-600 font-medium max-w-lg mx-auto leading-relaxed">
                 Felicidades, el esquema de vacunación está completo. Una protección duradera con menos dosis.
               </p>
            </div>
          </Step>
        </Stepper>
      )}
      </div>
    </div>
  )
}
