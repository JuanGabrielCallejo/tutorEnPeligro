"use client";

import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { CHARACTER_HEIGHT, CHARACTER_WIDTH, CHARACTER_CROUCH_HEIGHT } from '@/lib/game-constants';

interface CharacterProps {
  position: { x: number; y: number };
  state: 'idle' | 'running' | 'jumping' | 'crouching';
  direction: 'left' | 'right';
  animationToggle: boolean;
}

const Character = ({ position, state, direction, animationToggle }: CharacterProps) => {
  const isCrouching = state === 'crouching';
  const height = isCrouching ? CHARACTER_CROUCH_HEIGHT : CHARACTER_HEIGHT;
  const width = CHARACTER_WIDTH;

  const idleImage = '/character.png';
  const actionImage = '/character_action.png';
  const crouchImage = '/character_crouch.png';

  let characterImageSrc = idleImage;
  
  if (isCrouching) {
    characterImageSrc = crouchImage;
  } else if (state === 'jumping') {
    characterImageSrc = actionImage;
  } else if (state === 'running') {
    characterImageSrc = animationToggle ? actionImage : idleImage;
  }

  return (
    <div
      className={cn('character absolute', state)}
      style={{
        left: position.x,
        top: position.y,
        width: width,
        height: height,
        transition: 'height 0.1s ease-out',
        transform: direction === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
      }}
    >
      <Image
        src={characterImageSrc}
        alt="Character"
        width={width}
        height={isCrouching ? CHARACTER_CROUCH_HEIGHT : CHARACTER_HEIGHT}
        style={{
          objectFit: 'contain',
          position: 'absolute',
          bottom: 0,
          left: 0,
          imageRendering: 'pixelated'
        }}
        unoptimized
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          let placeholder = `https://placehold.co/${width}x${CHARACTER_HEIGHT}/34d399/FFFFFF?text=P`; // Default idle
          if (state === 'crouching') {
            placeholder = `https://placehold.co/${width}x${CHARACTER_CROUCH_HEIGHT}/f87171/FFFFFF?text=C`;
          } else if (state === 'running' || state === 'jumping') {
            placeholder = `https://placehold.co/${width}x${CHARACTER_HEIGHT}/facc15/FFFFFF?text=A`;
          }
          
          if (target.src !== placeholder) {
            target.srcset = placeholder;
            target.src = placeholder;
          }
        }}
      />
    </div>
  );
};

export default React.memo(Character);
