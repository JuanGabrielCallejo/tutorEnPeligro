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
  const { x, y, width, height } = obstacle;

  return (
    <div
      className="pixel-art absolute bg-destructive"
      style={{
        left: x - offset,
        top: y,
        width: width,
        height: height,
        border: '2px solid hsl(var(--foreground))'
      }}
    >
    </div>
  );
};

export default React.memo(Obstacle);
