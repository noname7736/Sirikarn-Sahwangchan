import React from 'react';
import { Target, Lock, ShieldCheck, Fingerprint, Activity, Radio, Database, Link as LinkIcon } from 'lucide-react';
import { NeuralTarget } from '../types';

interface TargetCardProps {
  target: NeuralTarget;
}

export const TargetCard: React.FC<TargetCardProps> = ({ target }) => {
  return (
    <div className="bg-slate-950/90 border border-cyan-500/50 rounded-sm p-5 relative overflow-hidden shadow-[0_0_30px_rgba(6,182,212,0.15)] group">
      
      {/* Background Grid Animation */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-10"></div>
      
      {/* Scanning Bar */}
      <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500/50 blur-[2px] animate-[pulse_1s_infinite]"></div>

      {/* Header */}
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full border-2 border-cyan-500 flex items-center justify-center bg-cyan-950/30 overflow-hidden">
               <LinkIcon className="w-8 h-8 text-cyan-500/80 animate-pulse" />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-cyan-500 text-black text-[10px] font-bold px-1 rounded">LINKED</div>
            {/* Spinning ring */}
            <div className="absolute inset-0 border border-cyan-500/30 rounded-full animate-spin-slow" style={{margin: '-4px'}}></div>
          </div>
          
          <div>
            <div className="flex items-center space-x-2 mb-1">
                <Target className="w-4 h-4 text-cyan-400 animate-pulse" />
                <h2 className="text-xs text-cyan-500 font-bold tracking-[0.2em] uppercase glow">Mind Link Target</h2>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-white tracking-wide font-tech text-glow">{target.target_full_name}</h1>
            <div className="flex items-center space-x-2 mt-1">
                <span className="text-[10px] text-slate-500 font-mono">NEURAL_ID:</span>
                <span className="text-xs font-mono text-cyan-300 bg-cyan-900/20 px-1 border border-cyan-900/50">{target.neural_signature_id}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Connection Status Banner */}
      <div className="bg-cyan-900/20 border-y border-cyan-500/30 py-2 px-3 mb-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
            <span className="text-xs font-bold text-cyan-400 tracking-wider">TELEPATHIC BRIDGE: ACTIVE</span>
        </div>
        <span className="text-[10px] font-mono text-cyan-600">ZERO_LATENCY</span>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-3 text-xs relative z-10">
        <div className="bg-black/40 p-2 border border-slate-800 flex items-center space-x-3">
            <Activity className="w-4 h-4 text-cyan-600" />
            <div>
                <div className="text-[9px] text-slate-500 uppercase">Synchronization</div>
                <div className="text-cyan-300 font-mono">100.00%</div>
            </div>
        </div>

        <div className="bg-black/40 p-2 border border-slate-800 flex items-center space-x-3">
            <Database className="w-4 h-4 text-emerald-600" />
            <div>
                <div className="text-[9px] text-slate-500 uppercase">Shared Memory</div>
                <div className="text-emerald-300 font-mono">ACCESSIBLE</div>
            </div>
        </div>

        <div className="bg-black/40 p-2 border border-slate-800 flex items-center space-x-3">
            <Lock className="w-4 h-4 text-orange-600" />
            <div>
                <div className="text-[9px] text-slate-500 uppercase">Privacy Layer</div>
                <div className="text-orange-300 font-mono">SHARED</div>
            </div>
        </div>

        <div className="bg-black/40 p-2 border border-slate-800 flex items-center space-x-3">
            <Radio className="w-4 h-4 text-purple-600" />
            <div>
                <div className="text-[9px] text-slate-500 uppercase">Thought Voice</div>
                <div className="text-purple-300 font-mono">ENABLED</div>
            </div>
        </div>

        <div className="col-span-2 bg-gradient-to-r from-emerald-950/40 to-transparent p-3 border-l-2 border-emerald-500 mt-2">
          <div className="flex items-center space-x-2 text-emerald-400 mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span className="font-bold uppercase tracking-wider">Primary Sponsor Endorsement</span>
          </div>
          <div className="font-tech text-lg text-white ml-6">{target.primary_sponsor}</div>
        </div>
      </div>
    </div>
  );
};