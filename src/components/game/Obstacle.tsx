"use client";

import React from 'react';

interface ObstacleType {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'duck' | 'jump';
}

interface ObstacleProps {
  obstacle: ObstacleType;
  offset: number;
}

const Obstacle = ({ obstacle, offset }: ObstacleProps) => {
  const { x, y, width, height, type } = obstacle;

  const text = type === 'jump'
    ? 'while(alive) {\n  jump();\n}'
    : 'if(tooHigh) {\n  duck();\n}';

  return (
    <div
      className="pixel-art absolute bg-destructive text-destructive-foreground flex items-center justify-center p-2 text-center font-code"
      style={{
        left: x - offset,
        top: y,
        width: width,
        height: height,
        border: '2px solid hsl(var(--foreground))',
        whiteSpace: 'pre-wrap',
        lineHeight: '1.2',
        fontSize: '12px'
      }}
    >
        {text}
    </div>
  );
};

export default React.memo(Obstacle);
