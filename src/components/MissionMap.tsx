import React from 'react';
import { motion } from 'framer-motion';
import { MISSION_NODES } from '../data/mockData';
import { Navigation, Crosshair } from 'lucide-react';

export const MissionMap: React.FC = () => {
  return (
    <div className="space-y-6 pb-20">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tighter text-bridge-neon uppercase">Mission Map</h1>
          <p className="text-[10px] text-gray-400 font-mono">NODE TOPOGRAPHY // GLOBAL BRIDGE</p>
        </div>
        <div className="p-2 rounded-full bg-bridge-neon/10 border border-bridge-neon/20">
          <Navigation className="text-bridge-neon w-4 h-4" />
        </div>
      </header>

      {/* Stylized Map Viewport */}
      <div className="relative aspect-[4/3] w-full bg-gray-900/50 rounded-3xl border border-white/5 backdrop-blur-md overflow-hidden flex items-center justify-center">
        {/* Abstract Continent Shapes (Simplified SVG) */}
        <svg viewBox="0 0 400 300" className="absolute inset-0 w-full h-full opacity-20 fill-gray-800">
           <path d="M50,100 Q80,50 150,80 T250,50 T350,120 T300,200 T150,250 T50,200 Z" />
           <path d="M100,150 Q130,120 180,150 T220,180 T180,220 T120,200 Z" />
        </svg>

        {/* Scanning Line Animation */}
        <motion.div 
          animate={{ top: ['0%', '100%', '0%'] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 right-0 h-[1px] bg-bridge-neon/30 z-10"
        />

        {/* Map Markers */}
        <div className="relative w-full h-full">
          {MISSION_NODES.map((node) => {
            // Mapping lat/lng to simple 0-100% (Very approximate for stylized map)
            const x = ((node.lng + 180) / 360) * 100;
            const y = (1 - (node.lat + 90) / 180) * 100;
            
            return (
              <motion.div
                key={node.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute flex flex-col items-center"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <div className="relative">
                  <motion.div 
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`absolute inset-0 rounded-full ${node.status === 'online' ? 'bg-bridge-success' : node.status === 'alert' ? 'bg-bridge-accent' : 'bg-gray-500'}`}
                  />
                  <div className={`w-2 h-2 rounded-full border border-white/20 ${node.status === 'online' ? 'bg-bridge-success' : node.status === 'alert' ? 'bg-bridge-accent' : 'bg-gray-500'}`} />
                </div>
                <span className="mt-1 text-[7px] font-mono text-white/50 uppercase whitespace-nowrap bg-black/40 px-1 rounded">{node.name}</span>
              </motion.div>
            );
          })}
        </div>

        {/* HUD Elements */}
        <div className="absolute top-4 left-4 flex flex-col gap-1 pointer-events-none">
          <div className="flex items-center gap-2 text-[8px] font-mono text-bridge-neon uppercase tracking-tighter">
            <Crosshair className="w-3 h-3" /> Tracking Active
          </div>
        </div>
      </div>

      {/* Node Status List */}
      <div className="space-y-3">
        <h3 className="text-[10px] font-bold uppercase text-gray-500 px-1">Network Nodes</h3>
        <div className="grid grid-cols-1 gap-2">
          {MISSION_NODES.map((node) => (
            <div key={node.id} className="p-3 rounded-xl bg-gray-900/30 border border-white/5 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className={`w-1.5 h-1.5 rounded-full ${node.status === 'online' ? 'bg-bridge-success' : node.status === 'alert' ? 'bg-bridge-accent' : 'bg-gray-500'}`} />
                <div>
                  <p className="text-[10px] font-bold text-white uppercase">{node.name}</p>
                  <p className="text-[8px] text-gray-500 font-mono tracking-widest">{node.label}</p>
                </div>
              </div>
              <span className={`text-[8px] font-mono uppercase px-1.5 py-0.5 rounded border ${node.status === 'online' ? 'text-bridge-success border-bridge-success/20' : 'text-bridge-accent border-bridge-accent/20'}`}>
                {node.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
