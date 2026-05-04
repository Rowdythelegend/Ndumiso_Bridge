import React from 'react';
import { Network, Zap, Globe, Activity, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { LineChart, Line, XAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { VITAL_STATS } from '../data/mockData';

const MOCK_LINE_DATA = [
  { name: 'Jan', value: 45 },
  { name: 'Feb', value: 52 },
  { name: 'Mar', value: 48 },
  { name: 'Apr', value: 61 },
  { name: 'May', value: 55 },
  { name: 'Jun', value: 67 },
];

const IconMap: Record<string, any> = {
  Network, Zap, Globe, Activity
};

export const MissionControl: React.FC = () => {
  return (
    <div className="space-y-6 pb-20">
      <header className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tighter text-bridge-neon uppercase">Mission Control</h1>
          <p className="text-[10px] text-gray-400 font-mono">STATUS: ACTIVE // SECTOR: GLOBAL</p>
        </div>
        <div className="flex items-center space-x-2 bg-bridge-success/10 px-2 py-1 rounded border border-bridge-success/20">
          <div className="w-2 h-2 rounded-full bg-bridge-success animate-pulse" />
          <span className="text-[10px] font-mono text-bridge-success uppercase">System Live</span>
        </div>
      </header>

      {/* Grid Vitals */}
      <div className="grid grid-cols-2 gap-4">
        {VITAL_STATS.map((stat) => {
          const Icon = IconMap[stat.icon];
          return (
            <motion.div 
              key={stat.name}
              whileHover={{ scale: 1.02 }}
              className="p-3 rounded-xl bg-gray-900/50 border border-white/5 flex flex-col justify-between h-24 backdrop-blur-sm"
            >
              <div className="flex justify-between items-start">
                <Icon className="text-bridge-neon w-4 h-4" />
                {stat.trend === 'up' && <TrendingUp className="text-bridge-success w-3 h-3" />}
                {stat.trend === 'down' && <TrendingDown className="text-red-500 w-3 h-3" />}
                {stat.trend === 'stable' && <Minus className="text-gray-500 w-3 h-3" />}
              </div>
              <div>
                <p className="text-[9px] uppercase text-gray-500 font-bold">{stat.name}</p>
                <p className="text-xl font-mono text-white">{stat.value}%</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bridge Sync Chart */}
      <div className="p-4 rounded-xl bg-gray-900/50 border border-white/5 backdrop-blur-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-[10px] font-bold uppercase text-gray-400">Bridge Sync Index</h3>
          <span className="text-[10px] font-mono text-bridge-neon">+12.4%</span>
        </div>
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={MOCK_LINE_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
              <XAxis dataKey="name" stroke="#6b7280" fontSize={8} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#050a14', border: '1px solid #ffffff10', fontSize: '10px' }}
                itemStyle={{ color: '#00f2ff' }}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#00f2ff" 
                strokeWidth={2} 
                dot={false}
                activeDot={{ r: 4, strokeWidth: 0, fill: '#00f2ff' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* System Alerts */}
      <div className="space-y-2">
        <h3 className="text-[10px] font-bold uppercase text-gray-500 px-1">Active Protocols</h3>
        <div className="p-3 rounded-lg bg-bridge-accent/5 border border-bridge-accent/20 flex gap-3">
          <Activity className="text-bridge-accent w-4 h-4 shrink-0" />
          <div>
            <p className="text-xs font-bold text-bridge-accent uppercase tracking-wider">Bridge Expansion</p>
            <p className="text-[10px] text-gray-400">Initializing node synchronization across sub-Saharan sectors. Estimated completion: 04:00.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
