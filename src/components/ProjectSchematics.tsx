import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, Layers, Cpu, Database, Network } from 'lucide-react';

const ARCHITECTURE_LAYERS = [
  { id: 'l1', name: 'Physical Layer', icon: Cpu, detail: 'Modular hardware nodes with low-power satellite relay and mesh capabilities.', color: 'text-gray-400', border: 'border-gray-800' },
  { id: 'l2', name: 'Network Stack', icon: Network, detail: 'Decentralized protocol ensuring local-first connectivity and secure peer sync.', color: 'text-bridge-neon', border: 'border-bridge-neon/30' },
  { id: 'l3', name: 'Data Core', icon: Database, detail: 'Vectorized knowledge base for the Eternal Context Window system.', color: 'text-bridge-success', border: 'border-bridge-success/30' },
  { id: 'l4', name: 'Intelligence', icon: Box, detail: 'Clairvoyant logic layer for predictive analysis and gap identification.', color: 'text-bridge-accent', border: 'border-bridge-accent/30' },
];

export const ProjectSchematics: React.FC = () => {
  const [expanded, setExpanded] = React.useState<string | null>(null);

  return (
    <div className="space-y-6 pb-20">
      <header>
        <h1 className="text-2xl font-bold tracking-tighter text-white uppercase">Schematics</h1>
        <p className="text-[10px] text-gray-400 font-mono">SYSTEM ARCHITECTURE // EXPLODED VIEW</p>
      </header>

      <div className="relative py-12 flex flex-col items-center">
        <AnimatePresence mode="popLayout">
          {ARCHITECTURE_LAYERS.map((layer, index) => {
            const Icon = layer.icon;
            const isExpanded = expanded === layer.id;

            return (
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ 
                  opacity: 1, 
                  y: 0,
                  scale: isExpanded ? 1.05 : 1,
                  zIndex: isExpanded ? 50 : 10 - index
                }}
                layout
                onClick={() => setExpanded(isExpanded ? null : layer.id)}
                className={`relative w-full max-w-[280px] p-4 mb-[-30px] cursor-pointer rounded-2xl bg-gray-900/80 border ${layer.border} backdrop-blur-xl shadow-2xl transition-all hover:brightness-110`}
                style={{ 
                  transform: `perspective(1000px) rotateX(25deg)`,
                }}
              >
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${layer.color}`} />
                    <span className="text-[10px] font-bold text-white uppercase tracking-widest">{layer.name}</span>
                  </div>
                  <span className="text-[8px] font-mono text-gray-600 uppercase">Layer 0{4 - index}</span>
                </div>

                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-4 pt-4 border-t border-white/5"
                  >
                    <p className="text-[10px] text-gray-400 leading-relaxed font-mono">
                      {layer.detail}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="p-4 rounded-xl border border-white/5 bg-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Layers className="text-gray-500 w-4 h-4" />
          <span className="text-[10px] text-gray-500 uppercase font-mono">Select layer to inspect</span>
        </div>
      </div>
    </div>
  );
};
