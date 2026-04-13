import React from 'react';
import { motion } from 'motion/react';
import { 
  Wallet, 
  ReceiptText, 
  Send, 
  Phone, 
  Eye, 
  Home, 
  History, 
  HelpCircle 
} from 'lucide-react';
import { Header, GiantButton } from '../components/Components';

interface HomeScreenProps {
  onSendMoney: () => void;
  onPayBills: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onSendMoney, onPayBills }) => {
  return (
    <div className="min-h-screen flex flex-col pt-24 pb-32 px-6">
      <Header title="Davivienda" onMenu={() => {}} />
      
      <main className="max-w-2xl mx-auto w-full">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-davivienda-gray font-semibold text-lg">Hola, Usuario</p>
            <h2 className="text-3xl font-black text-gray-900">Modo Sencillo</h2>
          </div>
          <div className="bg-blue-50 text-davivienda-tertiary px-4 py-2 rounded-full flex items-center gap-2 border border-blue-100">
            <Eye size={20} />
            <span className="font-bold">Activo</span>
          </div>
        </div>

        <section className="mb-10 bg-white rounded-[40px] p-8 shadow-sm border border-gray-100">
          <div className="flex flex-col items-center text-center">
            <p className="text-davivienda-gray text-xl font-medium mb-2">Mi saldo disponible</p>
            <div className="flex items-center gap-3">
              <span className="text-davivienda-red font-black text-5xl">$ 1.500.000</span>
              <button className="bg-gray-100 p-3 rounded-full active:scale-95 transition-transform">
                <Eye size={24} />
              </button>
            </div>
          </div>
        </section>

        <nav className="space-y-6">
          <GiantButton 
            icon={<Wallet size={48} strokeWidth={2.5} />}
            title="Ver cuánto dinero tengo"
            subtitle="Revisar mis cuentas y ahorros"
            onClick={() => {}}
          />
          <GiantButton 
            icon={<ReceiptText size={48} strokeWidth={2.5} />}
            title="Pagar mis recibos"
            subtitle="Luz, agua, gas y otros servicios"
            onClick={onPayBills}
          />
          <GiantButton 
            icon={<Send size={48} strokeWidth={2.5} />}
            title="Enviar dinero a alguien"
            subtitle="Transferir a amigos o familiares"
            onClick={onSendMoney}
          />
        </nav>

        <div className="mt-12 p-6 bg-blue-100 text-davivienda-tertiary rounded-[32px] flex items-center justify-between border border-blue-200">
          <div className="flex items-center gap-4">
            <HelpCircle size={40} />
            <div>
              <p className="font-bold text-xl">¿Necesita ayuda?</p>
              <p className="opacity-90">Estamos aquí para acompañarlo</p>
            </div>
          </div>
          <button className="bg-davivienda-tertiary text-white px-6 py-3 rounded-2xl font-bold text-lg active:scale-95 transition-transform shadow-md">
            Llamar ahora
          </button>
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 pt-4 bg-white rounded-t-[32px] border-t-4 border-davivienda-red shadow-2xl">
        <button className="flex flex-col items-center justify-center bg-red-50 text-davivienda-red rounded-2xl px-6 py-3 active:scale-95 transition-all">
          <Home size={32} strokeWidth={3} className="mb-1" />
          <span className="text-lg font-bold">Inicio</span>
        </button>
        <button className="flex flex-col items-center justify-center text-davivienda-gray px-6 py-3 hover:bg-gray-50 rounded-2xl transition-all">
          <History size={32} className="mb-1" />
          <span className="text-lg font-bold">Movimientos</span>
        </button>
        <button className="flex flex-col items-center justify-center text-davivienda-gray px-6 py-3 hover:bg-gray-50 rounded-2xl transition-all">
          <HelpCircle size={32} className="mb-1" />
          <span className="text-lg font-bold">Ayuda</span>
        </button>
      </nav>
    </div>
  );
};
