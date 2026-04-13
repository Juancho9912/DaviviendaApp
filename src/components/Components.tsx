import React from 'react';
import { motion } from 'motion/react';
import { 
  ChevronRight, 
  HelpCircle, 
  Menu, 
  Home, 
  History, 
  UserRound, 
  ArrowLeft, 
  ArrowRight, 
  X, 
  Fingerprint, 
  ShieldCheck, 
  Phone, 
  MessageCircle,
  CheckCircle2,
  Wallet,
  ReceiptText,
  Send,
  Star,
  Delete
} from 'lucide-react';

// --- Theme & Colors (Tokens) ---
export const Colors = {
  Primary: '#bb000f',
  PrimaryLight: '#e32122',
  Secondary: '#5f5e5e',
  Background: '#f9f9f9',
  Surface: '#ffffff',
  Tertiary: '#006193',
  Success: '#2e7d32',
  Outline: '#936e6a',
  BlueLight: '#cce5ff',
};

// --- Components ---

interface HeaderProps {
  title: string;
  onBack?: () => void;
  onHelp?: () => void;
  onMenu?: () => void;
  showClose?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ title, onBack, onHelp, onMenu, showClose }) => (
  <header className="fixed top-0 left-0 right-0 bg-davivienda-bg z-50 px-6 py-4 flex justify-between items-center border-b border-gray-200">
    <div className="flex items-center gap-4">
      {onBack && (
        <button onClick={onBack} className="p-2 -ml-2 text-davivienda-red active:scale-95 transition-transform" aria-label="Volver">
          <ArrowLeft size={32} strokeWidth={3} />
        </button>
      )}
      {showClose && (
        <button onClick={onBack} className="p-2 -ml-2 text-davivienda-red active:scale-95 transition-transform" aria-label="Cerrar">
          <X size={32} strokeWidth={3} />
        </button>
      )}
      {onMenu && (
        <button onClick={onMenu} className="p-2 -ml-2 text-davivienda-red active:scale-95 transition-transform" aria-label="Menú">
          <Menu size={32} strokeWidth={3} />
        </button>
      )}
      <h1 className="text-2xl font-black text-davivienda-red tracking-tight">{title}</h1>
    </div>
    <button onClick={onHelp} className="p-2 -mr-2 text-davivienda-red active:scale-95 transition-transform" aria-label="Ayuda">
      <HelpCircle size={32} strokeWidth={3} />
    </button>
  </header>
);

interface GiantButtonProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

export const GiantButton: React.FC<GiantButtonProps> = ({ icon, title, subtitle, onClick }) => (
  <button 
    onClick={onClick}
    className="w-full min-h-[120px] bg-white border-2 border-transparent active:border-davivienda-red active:scale-[0.98] transition-all duration-200 shadow-md rounded-[32px] p-6 flex items-center gap-6 text-left group"
  >
    <div className="w-20 h-20 bg-red-50 text-davivienda-red rounded-2xl flex items-center justify-center group-active:bg-davivienda-red group-active:text-white transition-colors">
      {icon}
    </div>
    <div className="flex-grow">
      <span className="block text-2xl font-bold text-gray-900 leading-tight">{title}</span>
      <span className="text-lg text-davivienda-gray font-medium mt-1">{subtitle}</span>
    </div>
  </button>
);

interface ActionButtonProps {
  label: string;
  onClick: () => void;
  icon?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'undo';
  fullWidth?: boolean;
}

export const ActionButton: React.FC<ActionButtonProps> = ({ label, onClick, icon, variant = 'primary', fullWidth = true }) => {
  const variants = {
    primary: 'bg-gradient-to-b from-davivienda-red-light to-davivienda-red text-white shadow-[0_8px_0_#930009]',
    secondary: 'bg-gray-100 text-davivienda-gray border-2 border-gray-200',
    success: 'bg-[#2e7d32] hover:bg-[#1b5e20] text-white shadow-lg',
    undo: 'bg-blue-100 text-davivienda-tertiary border border-blue-200',
  };

  return (
    <button 
      onClick={onClick}
      className={`
        ${fullWidth ? 'w-full' : ''} 
        min-h-[80px] rounded-[32px] px-8 flex items-center justify-center gap-4 
        text-2xl font-black active:translate-y-1 active:shadow-none transition-all inner-shadow-press
        ${variants[variant]}
      `}
    >
      {icon}
      <span className="uppercase tracking-wide">{label}</span>
    </button>
  );
};

export const UndoButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button 
    onClick={onClick}
    className="w-full min-h-[80px] bg-blue-100 text-davivienda-tertiary rounded-[32px] flex flex-col items-center justify-center active:scale-95 transition-transform"
  >
    <span className="text-xl font-bold">Cometí un error, quiero deshacer esta acción</span>
    <span className="text-sm opacity-80 font-normal">Deshacer envío</span>
  </button>
);
