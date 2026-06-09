import React from 'react';
import { useTypewriterStore } from '@/store/typewriter';

export const RibbonKnob: React.FC = () => {
  const { ribbonColor, toggleRibbonColor } = useTypewriterStore();
  const [rotating, setRotating] = React.useState(false);

  const handleClick = () => {
    setRotating(true);
    toggleRibbonColor();
    setTimeout(() => setRotating(false), 300);
  };

  const isRed = ribbonColor === 'red';

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        onClick={handleClick}
        className="group relative w-16 h-16 rounded-full shadow-knob focus:outline-none focus:ring-2 focus:ring-paper-aged/50 transition-transform"
        aria-label={`切换到${isRed ? '黑色' : '红色'}色带`}
        title={`当前: ${isRed ? '红色' : '黑色'}色带 — 点击切换`}
      >
        <div
          className={`absolute inset-0 rounded-full ${
            rotating ? 'animate-knob-turn' : ''
          }`}
          style={{
            background: `
              radial-gradient(circle at 30% 30%, #8a7356 0%, #5c4024 40%, #3d2914 70%, #2a1d0e 100%)
            `,
            boxShadow:
              'inset 0 2px 4px rgba(255,220,180,0.3), inset 0 -2px 4px rgba(0,0,0,0.5), 0 3px 8px rgba(0,0,0,0.5)',
          }}
        >
          <div
            className="absolute inset-2 rounded-full"
            style={{
              background: `
                conic-gradient(
                  from ${isRed ? 0 : 180}deg,
                  #8B0000 0deg,
                  #8B0000 90deg,
                  #1a1a1a 90deg,
                  #1a1a1a 180deg,
                  #8B0000 180deg,
                  #8B0000 270deg,
                  #1a1a1a 270deg,
                  #1a1a1a 360deg
                )
              `,
              opacity: 0.9,
            }}
          />

          <div className="absolute top-1/2 left-1/2 w-1 h-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-machine-dark/70" />
          <div className="absolute top-1/2 left-1/2 w-6 h-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-machine-dark/70" />
        </div>

        <div
          className="absolute top-1/2 left-1/2 w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, #7a6040 0%, #3d2914 100%)',
            boxShadow:
              'inset 0 1px 2px rgba(255,220,180,0.2), inset 0 -1px 2px rgba(0,0,0,0.5)',
          }}
        />
      </button>

      <div className="text-center font-typewriter text-xs text-paper-aged/80 select-none">
        <span
          className={`inline-block w-3 h-3 rounded-full mr-1.5 align-middle ${
            isRed ? 'bg-ink-red' : 'bg-ink-black'
          }`}
        />
        <span>{isRed ? '红色' : '黑色'}色带</span>
      </div>
    </div>
  );
};
