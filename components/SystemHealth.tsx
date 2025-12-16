import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, YAxis } from 'recharts';
import { Activity, Zap, Wifi, Cpu, Server } from 'lucide-react';

export const SystemHealth: React.FC = () => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    let tick = 0;
    const interval = setInterval(() => {
        tick++;
        setData(prev => {
            // Deterministic Mathematical Wave (No Random)
            // Signal = Base + Sine Wave + Cosine Wave (Simulating Breathing)
            const signal = 95 + Math.sin(tick * 0.1) * 2 + Math.cos(tick * 0.05) * 1;
            
            // Coherence = Base + High Frequency Sine (Simulating Brain Activity)
            const coherence = 90 + Math.sin(tick * 0.5) * 5 + Math.cos(tick * 0.2) * 2;
            
            const newItem = {
                time: tick,
                signal: signal,
                coherence: coherence,
            };
            const newData = [...prev, newItem];
            if (newData.length > 60) return newData.slice(-60);
            return newData;
        });
    }, 50); // High-frequency update
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4 h-full flex flex-col">
        {/* Top Metrics Row */}
        <div className="grid grid-cols-2 gap-2">
            <div className="bg-slate-900/50 border border-slate-800 p-2 rounded flex flex-col justify-between">
                <div className="text-[9px] text-slate-500 uppercase flex items-center gap-1"><Wifi className="w-3 h-3"/> UPLINK</div>
                <div className="text-sm font-tech text-emerald-400">PERMANENT</div>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 p-2 rounded flex flex-col justify-between">
                <div className="text-[9px] text-slate-500 uppercase flex items-center gap-1"><Zap className="w-3 h-3"/> LATENCY</div>
                <div className="text-sm font-tech text-cyan-400">ZERO</div>
            </div>
             <div className="bg-slate-900/50 border border-slate-800 p-2 rounded flex flex-col justify-between">
                <div className="text-[9px] text-slate-500 uppercase flex items-center gap-1"><Cpu className="w-3 h-3"/> LOAD</div>
                <div className="text-sm font-tech text-orange-400">OPTIMAL</div>
            </div>
             <div className="bg-slate-900/50 border border-slate-800 p-2 rounded flex flex-col justify-between">
                <div className="text-[9px] text-slate-500 uppercase flex items-center gap-1"><Server className="w-3 h-3"/> CORE</div>
                <div className="text-sm font-tech text-purple-400">ACTIVE</div>
            </div>
        </div>

      {/* Main Graph */}
      <div className="bg-black/80 border border-slate-800 p-2 rounded flex-1 min-h-[100px] relative overflow-hidden">
        <div className="absolute top-1 right-2 z-10">
             <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
        </div>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorSignal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <YAxis hide domain={[80, 110]} />
            <Area type="step" dataKey="signal" stroke="#10b981" strokeWidth={1.5} fillOpacity={1} fill="url(#colorSignal)" isAnimationActive={false} />
            <Area type="monotone" dataKey="coherence" stroke="#06b6d4" strokeWidth={1} fill="none" isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};