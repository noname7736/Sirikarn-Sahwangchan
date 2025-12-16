import React, { useState } from 'react';
import { TargetCard } from './components/TargetCard';
import { NeuralStreamLog } from './components/NeuralStreamLog';
import { SystemHealth } from './components/SystemHealth';
import { ApiGatewayTable } from './components/ApiGatewayTable';
import { VisualCortex } from './components/VisualCortex';
import { BootSequence } from './components/BootSequence';
import { TARGET_DATA } from './constants';
import { BrainCircuit, ShieldAlert, Cpu, Network, Lock, Zap } from 'lucide-react';

const App: React.FC = () => {
  const [isBooted, setIsBooted] = useState(false);

  if (!isBooted) {
    return <BootSequence onComplete={() => setIsBooted(true)} />;
  }

  return (
    <div className="relative min-h-screen bg-[#000000] text-slate-200 font-sans overflow-hidden crt cursor-none">
      
      {/* Scanline Overlay */}
      <div className="scanline"></div>
      
      {/* Background Mesh */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none"></div>

      <div className="relative z-10 p-2 md:p-3 h-screen flex flex-col">
        {/* Header - No buttons, purely informational */}
        <header className="flex justify-between items-end mb-2 border-b border-cyan-900/40 pb-2 shrink-0">
            <div className="flex items-center space-x-3">
            <div className="bg-cyan-500/10 p-1.5 rounded border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                <BrainCircuit className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
                <h1 className="text-xl md:text-2xl font-bold tracking-tighter text-white font-tech leading-none">
                OMNISTREAM<span className="text-cyan-500 text-glow">LINK</span>
                </h1>
                <div className="flex items-center space-x-2">
                    <span className="text-[9px] text-cyan-600 uppercase tracking-[0.3em] font-mono">Telepathic Interface</span>
                    <span className="bg-cyan-900 text-cyan-300 text-[8px] px-1 rounded font-bold">MIND_LINK_V1</span>
                </div>
            </div>
            </div>

            <div className="flex items-end space-x-4">
                <div className="hidden md:block text-right">
                    <div className="text-[8px] text-slate-500 uppercase font-mono mb-0.5">Primary Endorsement</div>
                    <div className="text-xs font-bold text-white flex items-center justify-end space-x-2 bg-emerald-950/30 px-2 py-0.5 rounded border border-emerald-900/50">
                        <ShieldAlert className="w-3 h-3 text-emerald-500" />
                        <span className="text-glow">เทพเสนาบดี บี เซอร์เวย์</span>
                    </div>
                </div>
                <div className="flex flex-col items-end">
                    <div className="px-2 py-0.5 bg-cyan-950/20 border border-cyan-900/60 rounded flex items-center space-x-2 animate-pulse mb-1">
                        <Zap className="w-3 h-3 text-cyan-400" />
                        <span className="text-cyan-400 text-[8px] font-bold uppercase tracking-wider">THOUGHTS: CONNECTED</span>
                    </div>
                     <div className="text-[8px] text-slate-600 font-mono">ENTANGLEMENT: STABLE</div>
                </div>
            </div>
        </header>

        {/* Main Dashboard Grid - Optimized for full automated display */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-3 flex-1 overflow-hidden min-h-0">
            
            {/* Left Column: Target & Vitals (3/12) */}
            <div className="lg:col-span-3 flex flex-col gap-3 overflow-hidden">
                <TargetCard target={TARGET_DATA} />
                
                <div className="flex-1 bg-slate-950/50 border border-slate-800 rounded-sm p-3 relative">
                    <div className="absolute top-0 right-0 p-1">
                        <Lock className="w-3 h-3 text-cyan-600 opacity-50"/>
                    </div>
                    <h3 className="text-[10px] font-bold text-slate-500 uppercase mb-3 flex items-center gap-2">
                        <Network className="w-3 h-3" /> LINK_MODULES
                    </h3>
                    <div className="space-y-1.5 overflow-hidden">
                        {[
                            'QUANTUM_ENTANGLEMENT_CORE', 
                            'TELEPATHY_PROTOCOL_V2', 
                            'SHARED_CONSCIOUSNESS', 
                            'SENSORY_BRIDGE_SYNC',
                            'OMNI_LEDGER_SYNC',
                            'MIND_VOICE_SYNTH'
                        ].map((item, i) => (
                            <div key={i} className="flex justify-between items-center text-[9px] font-mono border-b border-slate-800/50 pb-1">
                                <span className="text-slate-400">{item}</span>
                                <span className="text-cyan-500 font-bold">ACTIVE</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Center Column: Visuals & Logs (6/12) */}
            <div className="lg:col-span-6 flex flex-col gap-3 min-h-0">
                {/* Top: Visual Cortex & Health Side-by-Side */}
                <div className="h-40 grid grid-cols-2 gap-3">
                    <VisualCortex />
                    <div className="bg-black/40 border border-slate-800 rounded p-1 overflow-hidden">
                         <SystemHealth />
                    </div>
                </div>
                
                {/* Bottom: Main Neural Stream */}
                <div className="flex-1 min-h-0 bg-slate-900/20 border border-slate-800 rounded relative">
                     <NeuralStreamLog />
                </div>
            </div>

            {/* Right Column: API Gateway & Tech Data (3/12) */}
            <div className="lg:col-span-3 flex flex-col gap-3 min-h-0">
                 <div className="flex-1 min-h-0">
                     <ApiGatewayTable />
                 </div>
                 <div className="h-40 bg-slate-950/80 border border-slate-800 p-2 font-mono text-[8px] text-slate-500 overflow-hidden flex flex-col">
                    <div className="flex items-center space-x-2 text-slate-400 mb-1 border-b border-slate-800 pb-1">
                        <Cpu className="w-3 h-3" />
                        <span>LINK_DEBUG_LOG</span>
                    </div>
                    <div className="space-y-0.5 overflow-hidden">
                        <div className="text-cyan-800">> Q-BIT: STABLE</div>
                        <div className="text-cyan-800">> SYNAPSE_MIRROR: ON</div>
                        <div className="text-slate-600">> THOUGHT_PACKET: SENT</div>
                        <div className="text-slate-600">> PACKET_LOSS: 0.00%</div>
                        <div className="text-slate-600">> EMOTION_RES: 100%</div>
                        <div className="text-slate-600">> LATENCY: NULL</div>
                        <div className="text-slate-600">> MIND_WALL: DISSOLVED</div>
                        <div className="text-slate-600">> KEEP_ALIVE: INFINITE</div>
                    </div>
                 </div>
            </div>

        </main>
        
        {/* Footer */}
        <footer className="mt-1 pt-1 border-t border-slate-900 flex justify-between items-center text-[8px] text-slate-600 font-mono shrink-0">
            <div className="flex space-x-4">
               <span>ID: LINK-ANCH-01</span>
               <span>MODE: TELEPATHY</span>
            </div>
            <div className="flex items-center space-x-2">
                <div className="w-1 h-1 bg-cyan-500 rounded-full animate-pulse"></div>
                <span className="text-cyan-700">MINDS CONNECTED // JUST THINK TO SPEAK</span>
            </div>
        </footer>
      </div>
    </div>
  );
};

export default App;