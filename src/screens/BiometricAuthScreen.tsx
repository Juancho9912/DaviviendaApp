import React from 'react';
import { motion } from 'motion/react';
import { Fingerprint, ShieldCheck, Lock } from 'lucide-react';
import { Header, ActionButton } from '../components/Components';

interface BiometricAuthScreenProps {
  onAuthSuccess: () => void;
}

export const BiometricAuthScreen: React.FC<BiometricAuthScreenProps> = ({ onAuthSuccess }) => {
  return (
    <div className="min-h-screen flex flex-col pt-24 pb-12 px-6">
      <Header title="Davivienda" />
      
      <main className="flex-grow flex flex-col items-center justify-center text-center max-w-lg mx-auto w-full">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mb-12 relative"
        >
          <div className="w-64 h-64 md:w-80 md:h-80 bg-white rounded-full flex items-center justify-center shadow-lg border-4 border-red-50 active:scale-95 transition-transform cursor-pointer">
            <Fingerprint size={160} className="text-davivienda-red" strokeWidth={1.5} />
          </div>
          <div className="absolute inset-0 bg-davivienda-red opacity-5 rounded-full blur-3xl -z-10 animate-pulse"></div>
        </motion.div>

        <header className="space-y-6 mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight tracking-tight">
            Toca aquí para entrar con tu huella.
          </h1>
          <p className="text-2xl md:text-3xl font-medium text-davivienda-gray leading-relaxed">
            No necesitas recordar claves.
          </p>
        </header>

        <div className="w-full space-y-6">
          <ActionButton 
            label="Iniciar Sesión Ahora" 
            onClick={onAuthSuccess}
            icon={<Lock size={32} strokeWidth={3} />}
          />
          
          <button className="w-full h-20 bg-gray-100 text-davivienda-gray rounded-[32px] border-2 border-gray-200 flex items-center justify-center gap-4 active:scale-[0.98] transition-all">
            <span className="text-xl font-bold">Usar mi clave manual</span>
          </button>
        </div>

        <footer className="mt-16 bg-blue-50 p-8 rounded-[40px] flex items-start gap-5 text-left border border-blue-100">
          <ShieldCheck size={40} className="text-davivienda-tertiary flex-shrink-0" />
          <div>
            <h2 className="text-xl font-bold text-davivienda-tertiary mb-2">Tu seguridad es primero</h2>
            <p className="text-lg text-davivienda-gray leading-normal">
              Solo tú puedes acceder con tu huella dactilar. Es rápido, seguro y privado.
            </p>
          </div>
        </footer>
      </main>

      <div className="fixed bottom-0 left-0 w-full p-4 bg-white/80 backdrop-blur-md flex justify-center items-center">
        <div className="flex items-center gap-3 py-2 px-6 bg-white rounded-full shadow-sm border border-gray-100">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-lg font-bold text-davivienda-gray">Modo Sencillo Activo</span>
        </div>
      </div>
    </div>
  );
};
