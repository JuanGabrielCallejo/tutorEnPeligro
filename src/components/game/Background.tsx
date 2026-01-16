"use client";

import React from 'react';
import { GAME_WIDTH, GROUND_Y, GAME_HEIGHT } from '@/lib/game-constants';

interface BackgroundProps {
  offset: number;
}

const Locker = React.memo(({ index }: { index: number }) => (
  <div
    className="absolute"
    style={{
      left: index * 60,
      bottom: GAME_HEIGHT - GROUND_Y,
      width: '50px',
      height: '120px',
      backgroundColor: '#B22222',
      border: '2px solid hsl(var(--foreground))',
    }}
  >
    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-black/20"></div>
    <div className="absolute top-8 w-full h-8 border-y-2 border-black/50 p-1">
      <div className="w-full h-full border-y-2 border-black/20"></div>
    </div>
  </div>
));

const Chalkboard = React.memo(({ index }: { index: number }) => (
    <div
      className="absolute"
      style={{
        left: index * 200,
        bottom: GAME_HEIGHT - GROUND_Y + 140,
        width: '150px',
        height: '80px',
        backgroundColor: '#2E4035',
        border: '6px solid #8B4513',
      }}
    >
      <p className="text-white font-mono text-xs p-1">E=mc²</p>
    </div>
));


const Background = ({ offset }: BackgroundProps) => {
  const bgWidth = GAME_WIDTH * 3;
  const numLockers = 40;
  const numChalkboards = 15;

  return (
    <div
      className="absolute top-0 left-0 w-full h-full"
      style={{
        transform: `translateX(-${offset % bgWidth}px)`,
        width: `${bgWidth}px`,
      }}
    >
      <div className='w-full h-full absolute top-0 left-0'>
        {Array.from({ length: numChalkboards }).map((_, i) => (
            <Chalkboard key={`chalk-${i}`} index={i} />
        ))}
        {Array.from({ length: numLockers }).map((_, i) => (
            <Locker key={`locker-${i}`} index={i} />
        ))}
      </div>
      <div className='w-full h-full absolute' style={{ left: bgWidth }}>
        {Array.from({ length: numChalkboards }).map((_, i) => (
            <Chalkboard key={`chalk-2-${i}`} index={i} />
        ))}
        {Array.from({ length: numLockers }).map((_, i) => (
            <Locker key={`locker-2-${i}`} index={i} />
        ))}
      </div>
    </div>
  );
};

export default React.memo(Background);
