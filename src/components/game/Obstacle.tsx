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

const obstacleText = [
    "EXCURSION",
    "CORREOS DEL CENTRO",
    "NIÑAS PARQUE",
    "TUTORÍA",
    "SILLAS NUEVAS",
    "FRUSTRACIÓN",
    "VOTAR EN CLASE",
    "VERÓNICA",
    "HABLAR DE SANCHO",
    "GARTIC PHONE",
    "SALTAR VALLA"
];

const Obstacle = ({ obstacle, offset }: ObstacleProps) => {
  const { x, y, width, height } = obstacle;
  const text = React.useMemo(() => obstacleText[Math.floor(Math.random() * obstacleText.length)], []);

  return (
    <div
      className="pixel-art absolute bg-primary flex items-center justify-center p-2"
      style={{
        left: x - offset,
        top: y,
        width: width,
        height: height,
      }}
    >
      <div 
        className="w-full h-full text-primary-foreground font-bold text-center flex items-center justify-center leading-tight"
        style={{ fontSize: '14px' }}
        contentEditable={true}
        suppressContentEditableWarning={true}
      >
        {text}
      </div>
    </div>
  );
};

export default React.memo(Obstacle);
