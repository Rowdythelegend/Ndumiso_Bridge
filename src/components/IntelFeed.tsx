import React from 'react';
import { motion } from 'framer-motion';
import { INTEL_ITEMS } from '../data/mockData';
import { Radio, Search, ShieldAlert, Cpu, Globe, ArrowRight } from 'lucide-react';

const CategoryIcon: Record<string, any> = {
  Tech: Cpu,
  Market: Search,
  Social: ShieldAlert,
  Bridge: Globe,
};

const ImpactColor: Record<string, string> = {
  low: 'text-gray-400',
  medium: 'text-bridge-neon',
  high: 'text-bridge-success',
  critical: 'text-bridge-accent',
};

export const IntelFeed: React.FC = () => {
  return (
    <div className="space-y-6 pb-20">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tighter text-bridge-success uppercase">Intel Feed</h1>
          <p className="text-[10px] text-gray-400 font-mono">STRATEGIC SIGNALS // OF INTEREST</p>
        </div>
        <Radio className="text-bridge-success w-5 h-5 animate-pulse mb-1" />
      </header>

      <div className="space-y-4">
        {INTEL_ITEMS.map((item, index) => {
          const Icon = CategoryIcon[item.category];
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative p-4 rounded-2xl bg-gray-900/40 border border-white/5 backdrop-blur-sm overflow-hidden"
            >
              {/* Vertical Impact Indicator Line */}
              <div className={`absolute left-0 top-0 bottom-0 w-1 ${item.impact === 'critical' ? 'bg-bridge-accent' : item.impact === 'high' ? 'bg-bridge-success' : 'bg-bridge-neon'}`} />
              
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded bg-white/5">
                    <Icon className="w-3 h-3 text-gray-400" />
                  </div>
                  <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">{item.category}</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[8px] font-mono text-gray-600 uppercase">Confidence</span>
                  <span className="text-[10px] font-mono text-bridge-success">{item.confidence}%</span>
                </div>
              </div>

              <h3 className="text-sm font-bold text-white mb-1 group-hover:text-bridge-success transition-colors">{item.title}</h3>
              <p className="text-[10px] text-gray-400 leading-relaxed mb-3 line-clamp-2">{item.summary}</p>

              <div className="flex justify-between items-center pt-3 border-t border-white/5">
                <span className={`text-[8px] font-bold uppercase tracking-tighter ${ImpactColor[item.impact]}`}>
                  Impact: {item.impact}
                </span>
                <button className="flex items-center gap-1 text-[9px] font-mono text-gray-500 hover:text-white transition-colors uppercase">
                  Full Dossier <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="p-6 rounded-2xl border border-dashed border-white/10 flex flex-col items-center justify-center text-center opacity-50">
        <Search className="w-6 h-6 text-gray-600 mb-2" />
        <p className="text-[10px] text-gray-500 font-mono uppercase">Scanning for new signals...</p>
      </div>
    </div>
  );
};
