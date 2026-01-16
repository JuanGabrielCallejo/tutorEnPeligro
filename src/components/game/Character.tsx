"use client";

import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { CHARACTER_HEIGHT, CHARACTER_WIDTH, CHARACTER_CROUCH_HEIGHT } from '@/lib/game-constants';

interface CharacterProps {
  position: { x: number; y: number };
  state: 'idle' | 'running' | 'jumping' | 'crouching';
}

const Character = ({ position, state }: CharacterProps) => {
  const isCrouching = state === 'crouching';
  const height = isCrouching ? CHARACTER_CROUCH_HEIGHT : CHARACTER_HEIGHT;
  const width = CHARACTER_WIDTH;

  const idleImage = '/character.png';
  const actionImage = '/character.png'; 

  let characterImageSrc = idleImage;
  if (state === 'running' || state === 'jumping') {
    characterImageSrc = actionImage;
  }

  return (
    <div
      className={cn('character absolute', state)}
      style={{
        left: position.x,
        top: position.y,
        width: width,
        height: height,
        transition: 'height 0.1s ease-out'
      }}
    >
      <Image
        src={characterImageSrc}
        alt="Character"
        width={width}
        height={CHARACTER_HEIGHT}
        style={{
          objectFit: 'contain',
          position: 'absolute',
          bottom: 0,
          left: 0,
          imageRendering: 'pixelated'
        }}
        unoptimized
      />
    </div>
  );
};

export default React.memo(Character);