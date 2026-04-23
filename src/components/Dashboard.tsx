import React from 'react';
import { Activity, Globe, Zap, Network, TrendingUp, AlertTriangle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

const MOCK_DATA = [
  { name: 'Jan', value: 45 },
  { name: 'Feb', value: 52 },
  { name: 'Mar', value: 48 },
  { name: 'Apr', value: 61 },
  { name: 'May', value: 55 },
  { name: 'Jun', value: 67 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="p-4 space-y-6 bg-bridge-dark min-h-screen text-white">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tighter text-bridge-neon uppercase">Mission Control</h1>
          <p className="text-xs text-gray-400 font-mono">ID: NDUMISO-BRIDGE-BETA-01</p>
        </div>
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-bridge-success animate-pulse" />
          <span className="text-xs font-mono text-bridge-success uppercase">System Live</span>
        </div>
      </header>

      {/* Global Pulse Grid */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="p-4 rounded-xl bg-gray-900 border border-bridge-neon/30 flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <Network className="text-bridge-neon w-5 h-5" />
            <TrendingUp className="text-bridge-success w-4 h-4" />
          </div>
          <div className="mt-4">
            <p className="text-[10px] uppercase text-gray-400 font-bold">Connectivity</p>
            <p className="text-2xl font-mono">68.4%</p>
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="p-4 rounded-xl bg-gray-900 border border-bridge-accent/30 flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <Zap className="text-bridge-accent w-5 h-5" />
            <Activity className="text-bridge-success w-4 h-4" />
          </div>
          <div className="mt-4">
            <p className="text-[10px] uppercase text-gray-400 font-bold">Power Stability</p>
            <p className="text-2xl font-mono">42.1%</p>
          </div>
        </motion.div>
      </div>

      {/* Main Pulse Chart */}
      <div className="p-4 rounded-xl bg-gray-900 border border-gray-800">
        <h3 className="text-xs font-bold uppercase mb-4 text-gray-400">Bridging Progress Index</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={MOCK_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
              <XAxis dataKey="name" stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#111827', border: '1px solid #1f2937' }}
                itemStyle={{ color: '#00f2ff' }}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#00f2ff" 
                strokeWidth={2} 
                dot={{ fill: '#00f2ff', r: 3 }}
                activeDot={{ r: 5, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Strategic Alerts */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase text-gray-400 px-1">Gap-Closing Radar</h3>
        <div className="p-3 rounded-lg bg-bridge-accent/10 border border-bridge-accent/20 flex gap-3">
          <AlertTriangle className="text-bridge-accent w-5 h-5 shrink-0" />
          <div>
            <p className="text-sm font-bold text-bridge-accent">Strategic Opportunity</p>
            <p className="text-xs text-gray-300">Satellite expansion in West Africa detected. Immediate opportunity for remote learning deployment in Sector 7.</p>
          </div>
        </div>
      </div>

      {/* Footer Navigation (Mock) */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-bridge-dark/80 backdrop-blur-md border-t border-gray-800">
        <div className="flex justify-around items-center">
          <Globe className="text-bridge-neon w-6 h-6" />
          <Activity className="text-gray-500 w-6 h-6" />
          <div className="bg-bridge-neon p-2 rounded-full -mt-8 shadow-lg shadow-bridge-neon/20">
            <Zap className="text-bridge-dark w-6 h-6" />
          </div>
          <Network className="text-gray-500 w-6 h-6" />
          <TrendingUp className="text-gray-500 w-6 h-6" />
        </div>
      </footer>
    </div>
  );
};
