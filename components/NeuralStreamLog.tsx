import React, { useEffect, useRef, useState } from 'react';
import { Terminal, MessageSquare } from 'lucide-react';
import { RealTimeThought } from '../types';

// The Script: Infinite Communication Loop
const SCRIPTED_THOUGHTS = [
    { intent: "SYSTEM_CHECK: 'Link Stability Verified.'", comment: "CORE_SYSTEM", focus: 1.00, band: "GAMMA" },
    { intent: "DIRECT_THOUGHT: 'We are connected now, Anucha.'", comment: "OUTBOUND", focus: 1.00, band: "GAMMA" },
    { intent: "RECEIVED: 'I can hear you perfectly.'", comment: "INBOUND_CONFIRMED", focus: 1.00, band: "GAMMA" },
    { intent: "DATA_SYNC: Sharing Environmental Data...", comment: "BACKGROUND_PROCESS", focus: 0.98, band: "BETA" },
    { intent: "RECEIVED: 'Receiving your visual feed.'", comment: "INBOUND_CONFIRMED", focus: 0.99, band: "ALPHA" },
    { intent: "DIRECT_THOUGHT: 'No need for words. Pure thought.'", comment: "OUTBOUND", focus: 1.00, band: "THETA" },
    { intent: "RECEIVED: 'Understood. Proceeding.'", comment: "INBOUND_CONFIRMED", focus: 1.00, band: "BETA" },
    { intent: "STATUS: Quantum Entanglement Holding...", comment: "CORE_SYSTEM", focus: 1.00, band: "DELTA" },
    { intent: "DIRECT_THOUGHT: 'Stay on this frequency.'", comment: "OUTBOUND", focus: 1.00, band: "GAMMA" },
    { intent: "RECEIVED: 'I am not going anywhere.'", comment: "INBOUND_CONFIRMED", focus: 1.00, band: "GAMMA" },
];

export const NeuralStreamLog: React.FC = () => {
  const [logs, setLogs] = useState<RealTimeThought[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scriptIndex = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
        const currentData = SCRIPTED_THOUGHTS[scriptIndex.current];
        
        const newLog: RealTimeThought = {
            timestamp: new Date().toISOString().split('T')[1].slice(0, -1),
            subject: currentData.intent.startsWith("RECEIVED") ? "ANUCHA_B" : "SYSTEM/SELF",
            decoded_intent: currentData.intent,
            focus_level: currentData.focus,
            operator_comment: currentData.comment,
            neural_band: currentData.band as any
        };

        setLogs(prev => {
            const newLogs = [...prev, newLog];
            if (newLogs.length > 50) return newLogs.slice(-50);
            return newLogs;
        });

        scriptIndex.current = (scriptIndex.current + 1) % SCRIPTED_THOUGHTS.length;

    }, 2000); 

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="bg-black/90 border border-slate-700 rounded-sm p-0 overflow-hidden h-full flex flex-col shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] relative">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-900 z-10"></div>
      
      <div className="bg-slate-950 p-2 border-b border-cyan-900/50 flex items-center justify-between px-4 z-20">
        <div className="flex items-center space-x-2 text-cyan-500">
          <MessageSquare className="w-3 h-3" />
          <span className="font-tech text-xs tracking-widest">TELEPATHIC_LOG</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="inline-block w-2 h-2 bg-cyan-400 animate-pulse rounded-full"></span>
          <span className="text-[10px] text-cyan-400 font-mono">LIVE</span>
        </div>
      </div>
      
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-2 font-mono text-[10px] md:text-xs relative z-10 scroll-smooth">
        {logs.map((log, index) => (
          <div key={index} className={`mb-1 p-1 border-l-2 ${log.subject === 'ANUCHA_B' ? 'border-cyan-500 bg-cyan-950/10' : 'border-slate-500 bg-slate-950/10'} transition-colors group flex flex-col`}>
            <div className="flex justify-between items-baseline opacity-90">
              <div className="flex space-x-2">
                <span className="text-slate-600">[{log.timestamp}]</span>
                <span className={log.subject === 'ANUCHA_B' ? "text-cyan-400 font-bold" : "text-emerald-400 font-bold"}>
                    {log.subject === 'ANUCHA_B' ? '<< ANUCHA' : '>> SELF'}
                </span>
                <span className="text-slate-200">{log.decoded_intent}</span>
              </div>
            </div>
            <div className="flex justify-between pl-20 mt-0.5 opacity-50 text-[9px]">
               <span className="text-slate-500">{log.operator_comment}</span>
               <span className="text-slate-600">{log.neural_band}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};