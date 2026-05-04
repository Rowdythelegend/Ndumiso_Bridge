import React from 'react';
import { motion } from 'framer-motion';
import { Brain, CloudSync, Database, Terminal } from 'lucide-react';

export const ECWStatus: React.FC = () => {
  return (
    <div className="space-y-6 pb-20">
      <header>
        <h1 className="text-2xl font-bold tracking-tighter text-bridge-accent uppercase">ECW Integration</h1>
        <p className="text-[10px] text-gray-400 font-mono">ETERNAL CONTEXT WINDOW // NEURAL SYNC</p>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {/* Core Sync Status */}
        <div className="relative p-6 rounded-3xl bg-gray-900/60 border border-bridge-accent/30 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-bridge-accent to-transparent opacity-50" />
          
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-bridge-accent/10">
                <Brain className="text-bridge-accent w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Neural Core</h3>
                <p className="text-[10px] text-bridge-accent font-mono">SYNC STATUS: NOMINAL</p>
              </div>
            </div>
            <span className="text-2xl font-mono font-bold text-bridge-accent">98.2%</span>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between text-[10px] font-mono text-gray-500">
              <span>MEMORY INGESTION</span>
              <span>12.4 TB / ∞</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '98.2%' }}
                className="h-full bg-bridge-accent shadow-[0_0_10px_rgba(112,0,255,0.5)]"
              />
            </div>
          </div>
        </div>

        {/* Knowledge Nodes */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-gray-900/40 border border-white/5">
            <Database className="text-bridge-neon w-4 h-4 mb-2" />
            <p className="text-[10px] font-bold text-gray-400 uppercase">Vector Nodes</p>
            <p className="text-xl font-mono">1,402</p>
          </div>
          <div className="p-4 rounded-2xl bg-gray-900/40 border border-white/5">
            <CloudSync className="text-bridge-success w-4 h-4 mb-2" />
            <p className="text-[10px] font-bold text-gray-400 uppercase">Uplink Speed</p>
            <p className="text-xl font-mono">1.2 Gb/s</p>
          </div>
        </div>

        {/* Terminal Simulation */}
        <div className="p-4 rounded-2xl bg-black/60 border border-white/5 font-mono text-[9px] text-bridge-success">
          <div className="flex items-center gap-2 mb-2 opacity-50">
            <Terminal className="w-3 h-3" />
            <span>ECW_DAEMON_LOG</span>
          </div>
          <div className="space-y-1">
            <p>&gt; Ingesting strategic signal from Sector 4...</p>
            <p>&gt; Cross-referencing with historical policy data...</p>
            <p>&gt; Optimization probability: 0.94</p>
            <p className="animate-pulse">&gt; Waiting for clairvoyant confirmation_</p>
          </div>
        </div>
      </div>
    </div>
  );
};
