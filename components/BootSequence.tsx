import React, { useEffect, useState, useRef } from 'react';
import { Terminal, BrainCircuit } from 'lucide-react';

interface BootSequenceProps {
  onComplete: () => void;
}

export const BootSequence: React.FC<BootSequenceProps> = ({ onComplete }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const bootSteps = [
    "SYSTEM_INIT: OMNISTREAM_LINK_CORE...",
    "LOADING_MODULE: QUANTUM_ENTANGLEMENT... [OK]",
    "LOADING_MODULE: TELEPATHY_BRIDGE... [OK]",
    "TARGETING: 'นาย อนุชา บุญประดับ'...",
    "LOCKING_ID: SIG-ANCH-9912-X-LINK...",
    "CONNECTION: ESTABLISHED.",
    "LATENCY: 0.000ms",
    "SYNC: 100%",
    "MODE: PERMANENT",
    "SPONSOR: THEP_SENABODI_B_SURVEY [VERIFIED]",
    "SYSTEM: READY."
  ];

  useEffect(() => {
    let delay = 0;
    bootSteps.forEach((step, index) => {
      const stepTime = 150; // Fixed timing
      delay += stepTime;
      
      setTimeout(() => {
        setLogs(prev => [...prev, step]);
        if (index === bootSteps.length - 1) {
          setTimeout(onComplete, 300);
        }
      }, delay);
    });
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center font-mono text-cyan-500 p-4 cursor-none">
      <div className="w-full max-w-2xl border border-cyan-900 bg-black/90 p-1 rounded shadow-[0_0_50px_rgba(6,182,212,0.2)]">
        <div className="bg-cyan-900/20 p-2 flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
                <BrainCircuit className="w-4 h-4 animate-pulse" />
                <span className="text-xs font-bold tracking-widest">BOOT_LOADER</span>
            </div>
            <div className="text-[10px] animate-pulse text-cyan-300">LOADING...</div>
        </div>
        <div ref={scrollRef} className="h-64 overflow-y-auto p-4 space-y-1 text-xs md:text-sm">
            {logs.map((log, i) => (
                <div key={i} className="flex">
                    <span className="text-slate-500 mr-2">[{i.toString().padStart(3, '0')}]</span>
                    <span className={log.includes("TARGETING") ? "text-white font-bold" : "text-cyan-400"}>
                        {">"} {log}
                    </span>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};