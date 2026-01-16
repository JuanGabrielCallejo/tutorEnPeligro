"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { CHARACTER_HEIGHT, CHARACTER_WIDTH, CHARACTER_CROUCH_HEIGHT } from '@/lib/game-constants';

interface CharacterProps {
  position: { x: number; y: number };
  state: 'idle' | 'running' | 'jumping' | 'crouching';
}

const Character = ({ position, state }: CharacterProps) => {
  const isCrouching = state === 'crouching';
  const height = isCrouching ? CHARACTER_CROUCH_HEIGHT : CHARACTER_HEIGHT;

  return (
    <div
      className={cn('character absolute', state)}
      style={{
        left: position.x,
        top: position.y,
        width: CHARACTER_WIDTH,
        height: height,
        transition: 'height 0.1s ease-out'
      }}
    >
      {/* Head */}
      <div className="character-part" style={{
        width: '24px', height: '24px', top: '0', left: '50%', transform: 'translateX(-50%)',
        backgroundColor: '#f1c27d', borderRadius: '2px',
      }}>
        {/* Hair */}
        <div className="character-part" style={{ width: '24px', height: '8px', top: '0', left: '0', backgroundColor: '#1a1a1a', borderRadius: '2px 2px 0 0' }}></div>
        {/* Eyes */}
        <div className="character-part" style={{ width: '4px', height: '4px', top: '10px', left: '4px', backgroundColor: 'white', border: '1px solid black' }}></div>
        <div className="character-part" style={{ width: '4px', height: '4px', top: '10px', right: '4px', backgroundColor: 'white', border: '1px solid black' }}></div>
         {/* Mustache */}
        <div className="character-part" style={{ width: '12px', height: '4px', bottom: '4px', left: '50%', transform: 'translateX(-50%)', backgroundColor: '#1a1a1a', borderRadius: '1px' }}></div>
      </div>
       
      {/* Torso */}
      <div className="character-part" style={{
        width: isCrouching ? '30px' : '20px', height: isCrouching ? '18px' : '30px', top: '22px', left: '50%',
        transform: 'translateX(-50%)', backgroundColor: '#2E8B57', borderRadius: '2px'
      }}></div>

      {/* Arms */}
      <div className={cn("arm front character-part")} style={{
        width: '8px', height: isCrouching ? '10px': '26px', top: '24px', left: isCrouching ? '2px' : '6px', transformOrigin: 'top center',
        backgroundColor: '#f1c27d'
      }}></div>
      <div className={cn("arm back character-part")} style={{
        width: '8px', height: isCrouching ? '10px': '26px', top: '24px', right: isCrouching ? '2px' : '6px', transformOrigin: 'top center',
        backgroundColor: '#f1c27d'
      }}></div>
      
      {/* Legs and Feet */}
      <div className="character-part" style={{
        position: 'absolute',
        bottom: 0,
        left: 'calc(50% - 12px)',
        width: '10px',
        height: isCrouching ? '10px' : '26px',
        zIndex: -1,
      }}>
        <div className={cn(state === 'running' && 'animate-walk-cycle')} style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#8B4513',
          transformOrigin: '5px 0px',
        }}></div>
      </div>
        <div className="character-part" style={{
        position: 'absolute',
        bottom: 0,
        left: 'calc(50% + 2px)',
        width: '10px',
        height: isCrouching ? '10px' : '26px',
        zIndex: -1,
      }}>
          <div className={cn(state === 'running' && 'animate-walk-cycle')} style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#8B4513',
          transformOrigin: '5px 0px',
          animationDelay: '-0.3s'
        }}></div>
      </div>
    </div>
  );
};

export default React.memo(Character);
