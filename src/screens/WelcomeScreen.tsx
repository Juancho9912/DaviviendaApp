import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { ActionButton } from '../components/Components';

interface WelcomeScreenProps {
  onActivate: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onActivate }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden flex flex-col items-center text-center p-10 border-t-8 border-davivienda-red"
      >
        <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mb-8">
          <CheckCircle2 size={64} className="text-davivienda-red" />
        </div>

        <h2 className="text-4xl font-black text-gray-900 leading-tight mb-4">
          ¿Deseas activar el Modo Sencillo?
        </h2>
        
        <p className="text-xl font-medium text-davivienda-gray mb-10 px-4 leading-relaxed">
          Diseñado para su comodidad: letras más grandes, botones fáciles de tocar y procesos guiados paso a paso.
        </p>

        <div className="w-full space-y-6">
          <ActionButton 
            label="Sí, activar" 
            onClick={onActivate}
            icon={<CheckCircle2 size={32} strokeWidth={3} />}
          />
          
          <button className="w-full py-6 text-xl font-bold text-davivienda-gray hover:bg-gray-50 rounded-2xl transition-colors">
            Ahora no, gracias
          </button>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-100 w-full">
          <p className="text-sm font-bold text-davivienda-gray/60 uppercase tracking-widest flex items-center justify-center gap-2">
            <ShieldCheck size={20} />
            Seguridad Davivienda
          </p>
        </div>
      </motion.div>
    </div>
  );
};
