import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Star, 
  UserPlus, 
  CheckCircle2, 
  Send, 
  Edit, 
  ShieldCheck,
  Camera,
  Plus,
  Delete,
  Home,
  Phone,
  MessageCircle,
  ReceiptText
} from 'lucide-react';
import { Header, ActionButton, UndoButton } from '../components/Components';

// --- Send Money Flow ---

interface Contact {
  id: string;
  name: string;
  detail: string;
  image: string;
}

const FAVORITE_CONTACTS: Contact[] = [
  { id: '1', name: 'Hijo Juan', detail: 'Cuenta Ahorros **** 4567', image: 'https://picsum.photos/seed/juan/200' },
  { id: '2', name: 'Nieta Sofía', detail: 'DaviPlata 310 555 1234', image: 'https://picsum.photos/seed/sofia/200' },
  { id: '3', name: 'Esposo Alberto', detail: 'Cuenta Corriente **** 8821', image: 'https://picsum.photos/seed/alberto/200' },
];

export const SendMoneyFlow: React.FC<{ onFinish: () => void, onBack: () => void }> = ({ onFinish, onBack }) => {
  const [step, setStep] = useState(1);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [amount, setAmount] = useState('0');

  const handleNext = () => setStep(s => s + 1);
  const handlePrev = () => {
    if (step === 1) onBack();
    else setStep(s => s - 1);
  };

  const addDigit = (digit: string) => {
    if (amount === '0') setAmount(digit);
    else if (amount.length < 9) setAmount(amount + digit);
  };

  const removeDigit = () => {
    if (amount.length === 1) setAmount('0');
    else setAmount(amount.slice(0, -1));
  };

  return (
    <div className="min-h-screen flex flex-col pt-24 pb-32">
      <Header title="Davivienda" onBack={handlePrev} />
      
      <main className="max-w-2xl mx-auto w-full px-6">
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="text-4xl font-black leading-tight text-gray-900 tracking-tight mb-4">
              ¿A quién quieres enviarle dinero?
            </h2>
            <p className="text-xl text-davivienda-gray mb-10 leading-relaxed">
              Selecciona uno de tus contactos favoritos para continuar.
            </p>
            
            <div className="space-y-6">
              {FAVORITE_CONTACTS.map(contact => (
                <button 
                  key={contact.id}
                  onClick={() => { setSelectedContact(contact); handleNext(); }}
                  className="w-full text-left bg-white p-6 rounded-[40px] shadow-sm border border-gray-100 flex items-center gap-6 active:scale-[0.98] transition-all"
                >
                  <div className="relative">
                    <img src={contact.image} alt={contact.name} className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-sm" />
                    <div className="absolute -bottom-1 -right-1 bg-davivienda-red p-1.5 rounded-full text-white">
                      <Star size={16} fill="white" />
                    </div>
                  </div>
                  <div className="flex-grow">
                    <p className="text-2xl font-black text-gray-900">{contact.name}</p>
                    <p className="text-lg text-davivienda-gray font-medium mt-1">{contact.detail}</p>
                  </div>
                  <ArrowRight size={32} className="text-davivienda-red" />
                </button>
              ))}
            </div>

            <button className="mt-12 w-full h-24 bg-gray-100 rounded-full flex items-center justify-center gap-4 text-2xl font-bold text-davivienda-gray active:scale-95 transition-all">
              <UserPlus size={32} />
              Escribir un número nuevo
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col h-full">
            <div className="flex gap-2 mb-8 items-center justify-center">
              <div className="h-2 w-12 rounded-full bg-gray-200"></div>
              <div className="h-3 w-16 rounded-full bg-davivienda-red shadow-sm"></div>
              <div className="h-2 w-12 rounded-full bg-gray-200"></div>
            </div>

            <div className="text-center mb-10">
              <h2 className="text-4xl font-black leading-tight tracking-tight text-gray-900 mb-2">
                ¿Cuánto dinero quieres enviar?
              </h2>
              <p className="text-lg text-davivienda-gray font-medium">Saldo disponible: $1.500.000</p>
            </div>

            <div className="bg-white rounded-[32px] p-8 w-full shadow-sm border-2 border-red-50 flex flex-col items-center justify-center text-center mb-10">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-davivienda-red mb-4">$</span>
                <span className="text-7xl font-black tracking-tighter text-gray-900">
                  {Number(amount).toLocaleString('es-CO')}
                </span>
              </div>
              <div className="h-1.5 w-48 bg-davivienda-red opacity-20 rounded-full"></div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(d => (
                <button key={d} onClick={() => addDigit(d)} className="h-20 bg-gray-100 rounded-2xl text-3xl font-bold text-gray-900 active:bg-gray-200 active:scale-95 transition-all">{d}</button>
              ))}
              <button onClick={removeDigit} className="h-20 bg-gray-50 rounded-2xl flex items-center justify-center active:bg-gray-200 active:scale-95 transition-all">
                <Delete size={32} />
              </button>
              <button onClick={() => addDigit('0')} className="h-20 bg-gray-100 rounded-2xl text-3xl font-bold text-gray-900 active:bg-gray-200 active:scale-95 transition-all">0</button>
              <button onClick={() => addDigit('00')} className="h-20 bg-gray-100 rounded-2xl text-3xl font-bold text-gray-900 active:bg-gray-200 active:scale-95 transition-all">00</button>
            </div>

            <div className="fixed bottom-0 left-0 w-full bg-white p-6 shadow-2xl">
              <ActionButton 
                label="Siguiente" 
                variant="success" 
                onClick={handleNext} 
                icon={<ArrowRight size={32} strokeWidth={3} />} 
              />
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="mb-8 text-center">
              <h2 className="text-4xl font-black leading-tight text-gray-900 mb-2">Revisa si todo está bien</h2>
              <p className="text-xl text-davivienda-gray font-medium">Paso 3 de 3: Confirmación</p>
            </div>

            <div className="bg-white rounded-[32px] p-8 shadow-sm flex flex-col items-center gap-8 border-b-8 border-gray-100">
              <div className="relative">
                <div className="w-40 h-40 rounded-full border-8 border-gray-50 overflow-hidden shadow-md">
                  <img src={selectedContact?.image} alt="Foto" className="w-full h-full object-cover" />
                </div>
                <div className="absolute bottom-1 right-1 bg-davivienda-red p-2.5 rounded-full shadow-md">
                  <CheckCircle2 size={24} className="text-white" fill="currentColor" />
                </div>
              </div>

              <div className="text-center">
                <p className="text-xl text-davivienda-gray mb-1">Se lo enviarás a:</p>
                <h3 className="text-4xl font-black text-gray-900 leading-none tracking-tight">{selectedContact?.name}</h3>
              </div>

              <div className="w-full h-1 bg-gray-100 rounded-full"></div>

              <div className="text-center">
                <p className="text-xl text-davivienda-gray mb-2">Monto total</p>
                <div className="inline-flex items-center justify-center bg-red-50 px-8 py-6 rounded-[24px]">
                  <span className="text-5xl font-black text-davivienda-red leading-none">
                    ${Number(amount).toLocaleString('es-CO')}
                  </span>
                </div>
              </div>

              <div className="w-full space-y-2 mt-4">
                <div className="flex justify-between items-center p-6 bg-gray-50 rounded-2xl">
                  <span className="text-lg font-semibold text-davivienda-gray">Desde:</span>
                  <span className="text-lg font-bold text-gray-900">Cuenta Ahorros ****902</span>
                </div>
                <div className="flex justify-between items-center p-6 bg-white rounded-2xl border border-gray-100">
                  <span className="text-lg font-semibold text-davivienda-gray">Comisión:</span>
                  <span className="text-lg font-bold text-davivienda-tertiary">Gratis</span>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-4">
              <ActionButton 
                label="SÍ, ENVIAR AHORA" 
                onClick={handleNext}
                icon={<Send size={32} strokeWidth={3} />}
              />
              <button onClick={() => setStep(2)} className="w-full h-20 bg-gray-100 text-davivienda-gray rounded-[24px] flex items-center justify-center gap-3 active:scale-98">
                <Edit size={24} />
                <span className="text-xl font-bold">No, corregir</span>
              </button>
            </div>

            <div className="mt-12 flex items-start gap-4 p-6 bg-blue-50 rounded-[24px] border border-blue-100">
              <ShieldCheck size={32} className="text-davivienda-tertiary flex-shrink-0" />
              <p className="text-lg text-davivienda-tertiary leading-snug">
                Esta transacción es segura y se verá reflejada de inmediato en la cuenta de <strong>{selectedContact?.name}</strong>.
              </p>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
            <div className="bg-white rounded-[40px] shadow-lg p-10 flex flex-col items-center">
              <div className="mb-10 w-32 h-32 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                <CheckCircle2 size={100} strokeWidth={2.5} />
              </div>

              <h1 className="text-4xl font-black leading-tight text-gray-900 mb-6">
                ¡Listo! Tu dinero se envió correctamente
              </h1>

              <div className="w-full bg-gray-50 rounded-3xl p-8 mb-10 text-left">
                <div className="flex flex-col gap-6">
                  <div className="flex justify-between items-center">
                    <span className="text-davivienda-gray text-xl">Valor enviado</span>
                    <span className="text-gray-900 text-2xl font-bold">${Number(amount).toLocaleString('es-CO')}</span>
                  </div>
                  <div className="h-px bg-gray-200 w-full"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-davivienda-gray text-xl">Destinatario</span>
                    <span className="text-gray-900 text-2xl font-bold">{selectedContact?.name}</span>
                  </div>
                </div>
              </div>

              <div className="w-full space-y-6">
                <ActionButton 
                  label="Volver al inicio" 
                  onClick={onFinish}
                  icon={<Home size={32} strokeWidth={3} />}
                />
                <UndoButton onClick={() => setStep(3)} />
              </div>
            </div>

            <div className="mt-12 max-w-md mx-auto">
              <p className="text-davivienda-gray text-lg leading-relaxed">
                ¿Necesitas ayuda con este envío? <br/>
                Llámanos a la <strong>Línea Roja</strong>
              </p>
              <div className="flex justify-center gap-4 mt-6">
                <div className="bg-gray-100 p-4 rounded-2xl flex items-center gap-2">
                  <Phone size={24} className="text-davivienda-tertiary" />
                  <span className="font-bold text-lg">#322</span>
                </div>
                <div className="bg-gray-100 p-4 rounded-2xl flex items-center gap-2">
                  <MessageCircle size={24} className="text-davivienda-tertiary" />
                  <span className="font-bold text-lg">Chat de Ayuda</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};

// --- Pay Bills Flow ---

export const PayBillsFlow: React.FC<{ onFinish: () => void, onBack: () => void }> = ({ onFinish, onBack }) => {
  return (
    <div className="min-h-screen flex flex-col pt-24 pb-32">
      <Header title="Davivienda" onBack={onBack} />
      
      <main className="max-w-4xl mx-auto px-6 pt-10 w-full">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight tracking-tight">
            ¿Qué recibo quieres pagar?
          </h2>
          <p className="text-xl text-davivienda-gray mt-4 font-medium">Elige una de estas opciones para continuar.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <button className="group flex flex-col items-center justify-center p-12 bg-white rounded-[40px] shadow-sm border-2 border-transparent hover:border-davivienda-red transition-all duration-300 active:scale-[0.98] text-center min-h-[320px]">
            <div className="w-32 h-32 bg-red-50 rounded-full flex items-center justify-center mb-8 group-hover:bg-davivienda-red group-hover:text-white transition-colors">
              <Camera size={72} strokeWidth={2} />
            </div>
            <span className="text-2xl font-bold text-gray-900 leading-tight">Escanear el código de mi recibo</span>
          </button>

          <div className="bg-gray-100 rounded-[40px] p-8 flex flex-col">
            <div className="flex items-center gap-3 mb-8">
              <Star size={32} className="text-davivienda-red" fill="currentColor" />
              <h3 className="text-2xl font-bold text-gray-900">Pagos frecuentes</h3>
            </div>
            <div className="grid grid-cols-2 gap-6 flex-grow">
              {['Agua', 'Luz', 'Gas'].map(service => (
                <button key={service} className="flex flex-col items-center justify-center p-6 bg-white rounded-3xl hover:bg-red-50 transition-colors active:scale-95 group">
                  <div className="w-20 h-20 rounded-2xl bg-gray-50 flex items-center justify-center mb-3 border border-gray-100">
                    <ReceiptText size={40} className="text-davivienda-gray group-hover:text-davivienda-red" />
                  </div>
                  <span className="text-lg font-bold text-davivienda-gray group-hover:text-davivienda-red">{service}</span>
                </button>
              ))}
              <button className="flex flex-col items-center justify-center p-6 bg-white rounded-3xl hover:bg-red-50 transition-colors active:scale-95 group">
                <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center mb-3">
                  <Plus size={40} className="text-gray-400" />
                </div>
                <span className="text-lg font-bold text-davivienda-gray group-hover:text-davivienda-red">Ver otros</span>
              </button>
            </div>
          </div>
        </div>

        <div className="bg-gray-100 rounded-[32px] p-8 flex flex-col md:flex-row items-center gap-8 border-l-8 border-davivienda-tertiary">
          <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center flex-shrink-0">
            <ShieldCheck size={40} className="text-davivienda-tertiary" />
          </div>
          <div>
            <h4 className="text-2xl font-bold text-gray-900 mb-2">Pago Seguro</h4>
            <p className="text-lg text-davivienda-gray leading-relaxed">Tus pagos están protegidos por Davivienda. Una vez realices el pago, recibirás un comprobante digital de inmediato.</p>
          </div>
        </div>
      </main>
    </div>
  );
};
