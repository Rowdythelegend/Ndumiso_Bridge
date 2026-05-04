import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { USP_DATA } from '../data/mockData';
import { Shield, Target, Zap, Eye, Globe, Cpu } from 'lucide-react';

const IconMap: Record<string, any> = {
  Clairvoyance: Eye,
  'Tech Depth': Cpu,
  'Strategic Impact': Target,
  'Bridge Building': Globe,
  Adaptability: Zap,
  'Visionary Reach': Shield,
};

export const IdentityRadar: React.FC = () => {
  return (
    <div className="space-y-8 pb-20">
      <header>
        <h1 className="text-2xl font-bold tracking-tighter text-bridge-accent uppercase">Identity Matrix</h1>
        <p className="text-[10px] text-gray-400 font-mono">UNIQUE SELLING POINTS // CLAIRVOYANT PROFILE</p>
      </header>

      <div className="relative h-80 w-full bg-gray-900/30 rounded-3xl border border-white/5 backdrop-blur-md flex items-center justify-center overflow-hidden">
        {/* Decorative Hexagon Grid Background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#7000ff 0.5px, transparent 0.5px)', backgroundSize: '10px 10px' }} />
        
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={USP_DATA}>
            <PolarGrid stroke="#ffffff10" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 8, fontWeight: 'bold' }} />
            <Radar
              name="Ndumiso"
              dataKey="A"
              stroke="#7000ff"
              fill="#7000ff"
              fillOpacity={0.4}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {USP_DATA.map((usp) => {
          const Icon = IconMap[usp.subject] || Zap;
          return (
            <motion.div 
              key={usp.subject}
              whileHover={{ scale: 1.02 }}
              className="p-3 rounded-xl bg-gray-900/50 border border-white/5 flex items-center gap-3"
            >
              <div className="p-2 rounded-lg bg-bridge-accent/10 border border-bridge-accent/20">
                <Icon className="text-bridge-accent w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-white uppercase truncate">{usp.subject}</p>
                <div className="flex items-center gap-2">
                  <div className="h-1 w-12 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-bridge-accent" style={{ width: `${usp.A}%` }} />
                  </div>
                  <span className="text-[9px] font-mono text-bridge-accent">{usp.A}%</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="p-4 rounded-xl bg-bridge-accent/5 border border-bridge-accent/10">
        <p className="text-[10px] text-gray-400 italic leading-relaxed">
          "The mission is not just technical; it is structural. By bridging these gaps, we redefine the topography of global development."
        </p>
      </div>
    </div>
  );
};
