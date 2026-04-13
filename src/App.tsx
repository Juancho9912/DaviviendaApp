import React, { useState } from 'react';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { BiometricAuthScreen } from './screens/BiometricAuthScreen';
import { HomeScreen } from './screens/HomeScreen';
import { SendMoneyFlow, PayBillsFlow } from './screens/WizardFlows';
import { AnimatePresence, motion } from 'motion/react';

type AppScreen = 'WELCOME' | 'BIOMETRIC' | 'HOME' | 'SEND_MONEY' | 'PAY_BILLS';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('WELCOME');
  const [isSimpleModeActive, setIsSimpleModeActive] = useState(false);

  const handleActivateSimpleMode = () => {
    setIsSimpleModeActive(true);
    setCurrentScreen('BIOMETRIC');
  };

  const handleAuthSuccess = () => {
    setCurrentScreen('HOME');
  };

  const navigateTo = (screen: AppScreen) => {
    setCurrentScreen(screen);
  };

  return (
    <div className="min-h-screen bg-davivienda-bg overflow-x-hidden">
      <AnimatePresence mode="wait">
        {currentScreen === 'WELCOME' && (
          <WelcomeScreen key="welcome" onActivate={handleActivateSimpleMode} />
        )}

        {currentScreen === 'BIOMETRIC' && (
          <motion.div
            key="biometric"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <BiometricAuthScreen onAuthSuccess={handleAuthSuccess} />
          </motion.div>
        )}

        {currentScreen === 'HOME' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <HomeScreen 
              onSendMoney={() => navigateTo('SEND_MONEY')} 
              onPayBills={() => navigateTo('PAY_BILLS')} 
            />
          </motion.div>
        )}

        {currentScreen === 'SEND_MONEY' && (
          <motion.div
            key="send_money"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="w-full"
          >
            <SendMoneyFlow 
              onFinish={() => navigateTo('HOME')} 
              onBack={() => navigateTo('HOME')} 
            />
          </motion.div>
        )}

        {currentScreen === 'PAY_BILLS' && (
          <motion.div
            key="pay_bills"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="w-full"
          >
            <PayBillsFlow 
              onFinish={() => navigateTo('HOME')} 
              onBack={() => navigateTo('HOME')} 
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background decoration to mimic the design's "warmth" */}
      <div className="fixed -bottom-20 -right-20 w-80 h-80 opacity-5 pointer-events-none">
        <div className="w-full h-full bg-davivienda-red rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}
