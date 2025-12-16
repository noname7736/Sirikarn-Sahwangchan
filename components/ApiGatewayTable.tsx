import React from 'react';
import { Server, CheckCircle, Shield, Globe, Activity } from 'lucide-react';
import { API_ENDPOINTS } from '../constants';

export const ApiGatewayTable: React.FC = () => {
  return (
    <div className="bg-slate-950/80 border border-slate-700 rounded-sm overflow-hidden flex flex-col h-full">
      <div className="bg-slate-900 px-3 py-2 border-b border-slate-700 flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-2">
            <Globe className="w-4 h-4 text-cyan-500 animate-spin-slow" />
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-tech">OmniStream Global API Gateway <span className="text-emerald-600">v4.0.2</span></h3>
        </div>
        <div className="flex items-center space-x-3 text-[10px] font-mono">
            <div className="flex items-center space-x-1 text-emerald-500">
                <Shield className="w-3 h-3" />
                <span>ZERO_TRUST: ENABLED</span>
            </div>
            <div className="flex items-center space-x-1 text-orange-500">
                <Activity className="w-3 h-3" />
                <span>TRAFFIC: HIGH</span>
            </div>
        </div>
      </div>
      <div className="overflow-auto flex-1 custom-scrollbar">
        <table className="w-full text-left text-xs">
          <thead className="sticky top-0 bg-slate-900 z-10 shadow-sm">
            <tr className="text-slate-500 border-b border-slate-800 font-mono text-[10px]">
              <th className="px-3 py-2">PROTOCOL</th>
              <th className="px-3 py-2">ENDPOINT</th>
              <th className="px-3 py-2">MODULE</th>
              <th className="px-3 py-2 text-right">LATENCY</th>
              <th className="px-3 py-2 text-center">STATE</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50 font-mono">
            {API_ENDPOINTS.map((endpoint, idx) => (
              <tr key={idx} className="hover:bg-slate-800/30 transition-colors group">
                <td className="px-3 py-1.5">
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold tracking-wider ${
                        endpoint.method === 'POST' ? 'bg-indigo-950 text-indigo-400 border border-indigo-900' : 'bg-cyan-950 text-cyan-400 border border-cyan-900'
                    }`}>
                        {endpoint.method}
                    </span>
                </td>
                <td className="px-3 py-1.5 text-slate-300 font-tech tracking-tight group-hover:text-white">{endpoint.path}</td>
                <td className="px-3 py-1.5 text-slate-500 text-[10px] uppercase group-hover:text-emerald-400">{endpoint.description.split('::')[0]}</td>
                <td className="px-3 py-1.5 text-right text-emerald-500 font-bold">{endpoint.latency}</td>
                <td className="px-3 py-1.5 text-center">
                    <div className="flex items-center justify-center space-x-1">
                        <div className={`w-1.5 h-1.5 rounded-full ${endpoint.status === 'SECURE' ? 'bg-purple-500' : 'bg-emerald-500'} animate-pulse`}></div>
                        <span className={`text-[9px] font-bold ${endpoint.status === 'SECURE' ? 'text-purple-400' : 'text-emerald-400'}`}>{endpoint.status}</span>
                    </div>
                </td>
              </tr>
            ))}
             {/* Fake extra rows for density */}
             {[...Array(3)].map((_, i) => (
                <tr key={`extra-${i}`} className="opacity-30">
                     <td className="px-3 py-1.5"><span className="bg-slate-800 text-slate-500 px-1 text-[9px]">IDLE</span></td>
                     <td className="px-3 py-1.5 text-slate-600">/api/v4/maintenance/node_{i+10}</td>
                     <td className="px-3 py-1.5 text-slate-700">INFRA_GRID</td>
                     <td className="px-3 py-1.5 text-right text-slate-600">--</td>
                     <td className="px-3 py-1.5 text-center text-slate-600">STANDBY</td>
                </tr>
             ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};