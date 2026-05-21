import React from "react";
import BounceCards from './BounceCards';
import { TbStethoscope, TbVideo } from 'react-icons/tb';

const mobileCards = [
  {
    content: (
       <div className="flex flex-col items-center justify-center gap-4 text-center h-full">
         <div className="p-3 bg-blue-100 rounded-full">
            <TbStethoscope className="w-8 h-8 text-blue-600" />
         </div>
         <h3 className="text-xl font-bold text-slate-900">Consulta</h3>
         <div className="text-3xl font-bold text-slate-800 flex items-start">
            <span className="text-lg mt-1">$</span>600
         </div>
         <p className="text-sm text-slate-600">Presencial</p>
       </div>
    )
  },
  {
    content: (
       <div className="flex flex-col items-center justify-center gap-4 text-center h-full">
         <div className="p-3 bg-sky-100 rounded-full">
            <TbVideo className="w-8 h-8 text-sky-600" />
         </div>
         <h3 className="text-xl font-bold text-slate-900">Video</h3>
         <div className="text-3xl font-bold text-sky-500 flex items-start">
            <span className="text-lg mt-1">$</span>300
         </div>
         <p className="text-sm text-slate-600">Remota</p>
       </div>
    )
  }
];

export function MobilePricingBounce() {
  return (
    <div className="w-full flex justify-center py-10">
        <BounceCards 
            items={mobileCards} 
            containerWidth={350}
            containerHeight={300}
            transformStyles={[
                'rotate(-5deg) translate(-60px)',
                'rotate(5deg) translate(60px)'
            ]}
            enableHover={true}
        />
    </div>
  );
}