import React, { useEffect, useRef } from 'react';
import { Eye, Aperture, Maximize } from 'lucide-react';

export const VisualCortex: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameCount = 0;
    let animationFrameId: number;

    const draw = () => {
      frameCount++;
      const w = canvas.width;
      const h = canvas.height;
      
      // Clear with trail
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, w, h);

      // Deterministic Grid Logic
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.1)';
      ctx.lineWidth = 1;
      const gridSize = 20;
      
      // Draw grid
      for(let x = 0; x < w; x+=gridSize) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
      }
      for(let y = 0; y < h; y+=gridSize) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
      }

      // Deterministic Motion Pattern (Lissajous curve)
      const time = Date.now() / 2000;
      const x = (Math.sin(time * 1.5) * 0.4 + 0.5) * w;
      const y = (Math.cos(time * 1.2) * 0.4 + 0.5) * h;
      
      // Target Box
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 30, y - 30, 60, 60);
      
      // Data Text
      ctx.fillStyle = '#06b6d4';
      ctx.font = '10px monospace';
      // Deterministic Object ID based on coordinates
      const objId = Math.floor((x + y) % 1000); 
      ctx.fillText(`LNK_ID: ${objId}`, x - 30, y - 35);

      // Scanline (Deterministic)
      const scanY = (frameCount * 3) % h;
      ctx.fillStyle = 'rgba(6, 182, 212, 0.2)';
      ctx.fillRect(0, scanY, w, 2);

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div className="bg-black border border-cyan-900/50 rounded-lg overflow-hidden relative h-full min-h-[200px] flex flex-col">
      <div className="absolute top-2 left-2 z-10 flex items-center space-x-2 bg-black/80 px-2 py-1 rounded border border-cyan-900">
        <Eye className="w-3 h-3 text-cyan-500 animate-pulse" />
        <span className="text-[10px] text-cyan-400 font-mono tracking-wider">VISUAL LINK: ESTABLISHED</span>
      </div>
      <div className="absolute top-2 right-2 z-10 flex space-x-1">
        <Aperture className="w-4 h-4 text-cyan-500 animate-spin-slow" />
        <Maximize className="w-4 h-4 text-cyan-700" />
      </div>
      
      <canvas 
        ref={canvasRef} 
        width={400} 
        height={300} 
        className="w-full h-full object-cover opacity-90"
      />
      
      <div className="absolute bottom-0 left-0 right-0 bg-black/80 p-1 flex justify-between border-t border-cyan-900/50">
        <div className="text-[9px] font-mono text-cyan-600">SOURCE: ANUCHA_VISUAL_CORTEX</div>
        <div className="text-[9px] font-mono text-cyan-600">SYNC: 100%</div>
      </div>
    </div>
  );
};