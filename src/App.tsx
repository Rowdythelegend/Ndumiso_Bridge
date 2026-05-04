import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, Map, Radio, Shield, Layers, Brain } from 'lucide-react';
import { MissionControl } from './components/MissionControl';
import { MissionMap } from './components/MissionMap';
import { IntelFeed } from './components/IntelFeed';
import { IdentityRadar } from './components/IdentityRadar';
import { ProjectSchematics } from './components/ProjectSchematics';
import { ECWStatus } from './components/ECWStatus';

type Module = 'control' | 'missions' | 'intel' | 'identity' | 'schematics' | 'ecw';

const TABS = [
  { id: 'control' as Module, icon: LayoutGrid, label: 'Control' },
  { id: 'missions' as Module, icon: Map, label: 'Missions' },
  { id: 'intel' as Module, icon: Radio, label: 'Intel' },
  { id: 'ecw' as Module, icon: Brain, label: 'ECW' },
  { id: 'identity' as Module, icon: Shield, label: 'Identity' },
  { id: 'schematics' as Module, icon: Layers, label: 'Schematics' },
];

function App() {
  const [activeModule, setActiveModule] = useState<Module>('control');

  return (
    <div className="w-full min-h-screen bg-bridge-dark text-white selection:bg-bridge-neon/30 overflow-x-hidden relative">
      {/* Global Scanline Effect */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
      
      {/* Background Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-bridge-accent/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <main className="max-w-md mx-auto p-6 min-h-screen relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeModule}
            initial={{ opacity: 0, y: 10, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(10px)' }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          >
            {activeModule === 'control' && <MissionControl />}
            {activeModule === 'missions' && <MissionMap />}
            {activeModule === 'intel' && <IntelFeed />}
            {activeModule === 'identity' && <IdentityRadar />}
            {activeModule === 'schematics' && <ProjectSchematics />}
            {activeModule === 'ecw' && <ECWStatus />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Tactical Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 px-6 pb-8 pt-4 bg-gradient-to-t from-bridge-dark via-bridge-dark/95 to-transparent">
        <div className="max-w-md mx-auto bg-gray-900/40 backdrop-blur-2xl border border-white/5 rounded-2xl p-2 flex justify-between items-center shadow-2xl">
          {TABS.map((tab) => {
            const isActive = activeModule === tab.id;
            const Icon = tab.icon;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveModule(tab.id)}
                className={`relative flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-all duration-300 ${isActive ? 'text-bridge-neon' : 'text-gray-500 hover:text-gray-300'}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-bridge-neon/10 rounded-xl border border-bridge-neon/20"
                    transition={{ type: 'spring', bounce: 0.3, duration: 0.6 }}
                  />
                )}
                <Icon className={`w-5 h-5 relative z-10 ${isActive ? 'animate-pulse' : ''}`} />
                <span className="text-[7px] font-mono mt-1 uppercase tracking-tighter relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* HUD Corner Elements */}
      <div className="fixed top-4 left-6 pointer-events-none opacity-20 hidden md:block">
        <p className="text-[8px] font-mono text-bridge-neon uppercase">NDUMISO BRIDGE // v0.8.0-BETA</p>
      </div>
      <div className="fixed top-4 right-6 pointer-events-none opacity-20 hidden md:block">
        <p className="text-[8px] font-mono text-bridge-neon uppercase tracking-widest">{new Date().toLocaleTimeString()}</p>
      </div>
    </div>
  );
}

export default App;
