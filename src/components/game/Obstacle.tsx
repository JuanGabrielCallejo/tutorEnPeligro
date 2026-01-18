"use client";

import React from 'react';

interface ObstacleType {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'duck' | 'jump';
  text: string;
}

interface ObstacleProps {
  obstacle: ObstacleType;
  offset: number;
}

const Obstacle = ({ obstacle, offset }: ObstacleProps) => {
  const { x, y, width, height, text } = obstacle;

  return (
    <div
      className="pixel-art absolute bg-primary text-primary-foreground flex items-center justify-center p-2 text-center font-code"
      style={{
        left: x - offset,
        top: y,
        width: width,
        height: height,
        border: '2px solid hsl(var(--destructive))',
        boxShadow: '0 0 8px hsl(var(--destructive))',
        whiteSpace: 'pre-wrap',
        lineHeight: '1.2',
        fontSize: '14px',
        fontWeight: 'bold'
      }}
    >
        {text}
    </div>
  );
};

export default React.memo(Obstacle);
