"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  GAME_WIDTH,
  GAME_HEIGHT,
  GROUND_Y,
  GRAVITY,
  JUMP_FORCE,
  PLAYER_SPEED,
  CHARACTER_WIDTH,
  CHARACTER_HEIGHT,
  CHARACTER_CROUCH_HEIGHT,
  OBSTACLE_SPAWN_DISTANCE_MAX,
  OBSTACLE_SPAWN_DISTANCE_MIN,
  HITBOX_X_INSET,
  HITBOX_Y_INSET_TOP,
  HITBOX_Y_INSET_CROUCH_TOP
} from '@/lib/game-constants';
import { Button } from '@/components/ui/button';
import Character from './Character';
import Obstacle from './Obstacle';
import Background from './Background';

type GameState = 'menu' | 'playing' | 'paused' | 'gameOver' | 'gameWon';
type CharacterState = 'idle' | 'running' | 'jumping' | 'crouching';

interface ObstacleType {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'duck' | 'jump';
  passed: boolean;
  text: string;
}

interface DoorType {
  x: number;
  y: number;
  width: number;
  height: number;
}

const obstacleTexts = [
    'EXCURSION',
    'CORREOS DEL CENTRO',
    'NIÑAS PARQUE',
    'TUTORÍA',
    'SILLAS NUEVAS',
    'FRUSTRACIÓN',
    'VOTAR EN CLASE',
    'VERÓNICA',
    'HABLAR DE SANCHO',
    'GARTIC PHONE',
    'SALTAR VALLA'
];

const StickmanGame = () => {
  const [gameState, setGameState] = useState<GameState>('menu');
  const [score, setScore] = useState(0);

  const [characterPos, setCharacterPos] = useState({ x: 100, y: GROUND_Y - CHARACTER_HEIGHT });
  const [characterVel, setCharacterVel] = useState({ x: 0, y: 0 });
  const [characterState, setCharacterState] = useState<CharacterState>('idle');
  const [isOnGround, setIsOnGround] = useState(true);

  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const [animationToggle, setAnimationToggle] = useState(false);

  const [obstacles, setObstacles] = useState<ObstacleType[]>([]);
  const [worldOffset, setWorldOffset] = useState(0);
  const [isFinalStage, setIsFinalStage] = useState(false);
  const [door, setDoor] = useState<DoorType | null>(null);

  const keys = useRef<{ [key: string]: boolean }>({});
  const gameLoopRef = useRef<number>();
  const lastObstacleX = useRef(0);
  const animationIntervalRef = useRef<NodeJS.Timeout>();
  const jumpSoundRef = useRef<HTMLAudioElement | null>(null);
  const crouchSoundRef = useRef<HTMLAudioElement | null>(null);
  const musicSoundRef = useRef<HTMLAudioElement | null>(null);

  const createObstacle = useCallback((x: number): ObstacleType => {
    const type = Math.random() > 0.5 ? 'jump' : 'duck';
    const text = obstacleTexts[Math.floor(Math.random() * obstacleTexts.length)];
    const width = 120;
    let height: number;
    let y: number;

    if (type === 'jump') {
      height = 50;
      y = GROUND_Y - height;
    } else { // duck
      height = 60;
      y = GROUND_Y - CHARACTER_HEIGHT - 30; // Positioned for crouching
    }
    
    return { id: Date.now() + Math.random(), x, y, width, height, type, passed: false, text };
  }, []);

  const spawnInitialObstacles = useCallback(() => {
    let currentX = GAME_WIDTH;
    const newObstacles: ObstacleType[] = [];
    for (let i = 0; i < 5; i++) {
        currentX += OBSTACLE_SPAWN_DISTANCE_MIN + Math.random() * (OBSTACLE_SPAWN_DISTANCE_MAX - OBSTACLE_SPAWN_DISTANCE_MIN);
        const newObstacle = createObstacle(currentX);
        newObstacles.push(newObstacle);
        lastObstacleX.current = newObstacle.x;
    }
    setObstacles(newObstacles);
  }, [createObstacle]);

  const resetGame = useCallback(() => {
    setScore(0);
    setCharacterPos({ x: 100, y: GROUND_Y - CHARACTER_HEIGHT });
    setCharacterVel({ x: 0, y: 0 });
    setCharacterState('idle');
    setIsOnGround(true);
    setObstacles([]);
    setWorldOffset(0);
    lastObstacleX.current = 300;
    setIsFinalStage(false);
    setDoor(null);
    spawnInitialObstacles();
  }, [spawnInitialObstacles]);

  const startGame = useCallback(() => {
    resetGame();
    setGameState('playing');
  }, [resetGame]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      jumpSoundRef.current = new Audio('/jump.mp3');
      crouchSoundRef.current = new Audio('/crouch.mp3');
      musicSoundRef.current = new Audio('/music.mp3');
      if (musicSoundRef.current) {
        musicSoundRef.current.loop = true;
      }
    }
  }, []);

  useEffect(() => {
    const music = musicSoundRef.current;
    if (!music) return;

    if (gameState === 'playing') {
      music.play().catch(err => console.error("Failed to play music:", err));
    } else {
      music.pause();
    }
    
    if (gameState === 'menu' || gameState === 'gameOver' || gameState === 'gameWon') {
        music.currentTime = 0;
    }
  }, [gameState]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((gameState === 'gameOver' || gameState === 'menu' || gameState === 'gameWon') && e.key === 'Enter') {
        startGame();
        return;
      }
      
      if (e.key === 'Enter') {
        if (gameState === 'playing') {
          setGameState('paused');
          return;
        }
        if (gameState === 'paused') {
          setGameState('playing');
          return;
        }
      }
      
      if (gameState !== 'playing') return;

      keys.current[e.key] = true;
      if (e.key === 'ArrowUp' && isOnGround) {
        // The actual jump logic is now in the game loop to handle the door interaction correctly.
        // But we still play the sound here to make it responsive to the key press.
        if (jumpSoundRef.current) {
          jumpSoundRef.current.currentTime = 0;
          jumpSoundRef.current.play().catch(err => console.error("Failed to play jump sound:", err));
        }
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keys.current[e.key] = false;
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState, isOnGround, startGame]);

  const gameLoop = useCallback(() => {
    if (gameState !== 'playing') return;

    if (score >= 10 && !isFinalStage) {
        setIsFinalStage(true);
        setObstacles([]);
        const doorWidth = 80;
        const doorHeight = 120;
        setDoor({
            x: worldOffset + GAME_WIDTH,
            y: GROUND_Y - doorHeight,
            width: doorWidth,
            height: doorHeight,
        });
    }
  
    // Character logic
    let newVel = { ...characterVel };
    let newPos = { ...characterPos };
  
    // --- INPUT HANDLING ---
    const currentCharacterHeight = keys.current['ArrowDown'] ? CHARACTER_CROUCH_HEIGHT : CHARACTER_HEIGHT;
    
    // JUMP and ENTER DOOR
    if (keys.current['ArrowUp'] && isOnGround) {
      keys.current['ArrowUp'] = false; // Consume the key press
      
      const onTheDoor = isFinalStage && door &&
          (characterPos.x + CHARACTER_WIDTH - HITBOX_X_INSET > door.x - worldOffset) &&
          (characterPos.x + HITBOX_X_INSET < door.x - worldOffset + door.width) &&
          (Math.abs((characterPos.y + currentCharacterHeight) - door.y) < 1);

      if (onTheDoor) {
          setGameState('gameWon');
          return; // Exit loop
      } else {
          newVel.y = JUMP_FORCE;
          setIsOnGround(false);
          setCharacterState('jumping');
      }
    }

    // Horizontal movement
    let moving = false;
    if (keys.current['ArrowRight']) {
      newVel.x = PLAYER_SPEED;
      setDirection('right');
      moving = true;
    } else if (keys.current['ArrowLeft']) {
      newVel.x = -PLAYER_SPEED;
      setDirection('left');
      moving = true;
    } else {
      newVel.x = 0;
    }

    // --- PHYSICS AND COLLISIONS ---
    newPos.x += newVel.x;
    newPos.x = Math.max(0, Math.min(newPos.x, GAME_WIDTH / 2));
  
    newVel.y += GRAVITY;
    newPos.y += newVel.y;
  
    // Ground and platform collision
    let onPlatform = false;
    
    // Door is a platform
    if (isFinalStage && door) {
        const doorRect = { x: door.x - worldOffset, y: door.y, width: door.width, height: door.height };
        if (
            newVel.y >= 0 &&
            characterPos.y + currentCharacterHeight <= doorRect.y + 1 &&
            newPos.y + currentCharacterHeight >= doorRect.y &&
            newPos.x + HITBOX_X_INSET < doorRect.x + doorRect.width &&
            newPos.x + CHARACTER_WIDTH - HITBOX_X_INSET > doorRect.x
        ) {
            newPos.y = doorRect.y - currentCharacterHeight;
            newVel.y = 0;
            onPlatform = true;
        }
    }

    // Ground collision
    if (newPos.y >= GROUND_Y - currentCharacterHeight) {
      newPos.y = GROUND_Y - currentCharacterHeight;
      newVel.y = 0;
      onPlatform = true;
    }

    if (onPlatform) {
        if (!isOnGround) setIsOnGround(true);
    } else {
        if (isOnGround) setIsOnGround(false);
    }
  
    setCharacterPos(newPos);
    setCharacterVel(newVel);
  
    // --- STATE AND SCORING ---
    if (!isOnGround) {
      setCharacterState('jumping');
    } else if (keys.current['ArrowDown']) {
      if (characterState !== 'crouching') {
        if (crouchSoundRef.current) {
          crouchSoundRef.current.currentTime = 0;
          crouchSoundRef.current.play().catch(err => console.error("Failed to play crouch sound:", err));
        }
      }
      setCharacterState('crouching');
    } else if (moving) {
      setCharacterState('running');
    } else {
      setCharacterState('idle');
    }
  
    if (keys.current['ArrowRight'] && characterPos.x >= GAME_WIDTH / 2) {
      setWorldOffset(prev => prev + PLAYER_SPEED);
    }
  
    // Obstacle logic (only if not in final stage)
    if (!isFinalStage) {
        let collisionDetected = false;
        const charCrouching = characterState === 'crouching';
        
        const hitboxX = newPos.x + HITBOX_X_INSET;
        const hitboxWidth = CHARACTER_WIDTH - (2 * HITBOX_X_INSET);
        
        let hitboxY;
        let hitboxHeight;

        if (charCrouching) {
          hitboxY = newPos.y + HITBOX_Y_INSET_CROUCH_TOP;
          hitboxHeight = CHARACTER_CROUCH_HEIGHT - HITBOX_Y_INSET_CROUCH_TOP;
        } else {
          hitboxY = newPos.y + HITBOX_Y_INSET_TOP;
          hitboxHeight = CHARACTER_HEIGHT - HITBOX_Y_INSET_TOP;
        }
      
        const characterRect = {
          x: hitboxX,
          y: hitboxY,
          width: hitboxWidth,
          height: hitboxHeight
        };
      
        const updatedObstacles = obstacles.map(obs => {
            const obstacleRect = {
                x: obs.x - worldOffset,
                y: obs.y,
                width: obs.width,
                height: obs.height
            };

            if (
                characterRect.x < obstacleRect.x + obstacleRect.width &&
                characterRect.x + characterRect.width > obstacleRect.x &&
                characterRect.y < obstacleRect.y + obstacleRect.height &&
                characterRect.y + characterRect.height > obstacleRect.y
            ) {
                collisionDetected = true;
            }

            if (!obs.passed && characterRect.x > obstacleRect.x + obstacleRect.width) {
                setScore(s => s + 1);
                return { ...obs, passed: true };
            }
            return obs;
        }).filter(obs => obs.x - worldOffset + obs.width > 0);
      
        if (collisionDetected) {
          setGameState('gameOver');
        }
        
        const lastObs = updatedObstacles[updatedObstacles.length - 1];
        if (lastObs && lastObs.x - worldOffset < GAME_WIDTH) {
            const nextX = lastObs.x + OBSTACLE_SPAWN_DISTANCE_MIN + Math.random() * (OBSTACLE_SPAWN_DISTANCE_MAX - OBSTACLE_SPAWN_DISTANCE_MIN);
            updatedObstacles.push(createObstacle(nextX));
            lastObstacleX.current = nextX;
        }

        setObstacles(updatedObstacles);
    }
  
    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [characterPos, characterVel, gameState, isOnGround, worldOffset, obstacles, createObstacle, characterState, score, isFinalStage, door]);
  
  useEffect(() => {
    if (gameState === 'playing') {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
      animationIntervalRef.current = setInterval(() => {
        setAnimationToggle(prev => !prev);
      }, 150);
    }
    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
      if (animationIntervalRef.current) {
        clearInterval(animationIntervalRef.current);
      }
    };
  }, [gameState, gameLoop]);

  return (
    <div
      className="pixel-art relative overflow-hidden"
      style={{ 
        width: GAME_WIDTH, 
        height: GAME_HEIGHT,
        backgroundImage: "url('/fondo.png')",
        backgroundSize: 'cover'
      }}
    >
      {gameState === 'menu' && (
        <div className="absolute inset-0 bg-black/50 z-10 flex flex-col items-center justify-center">
          <h2 className="text-4xl font-bold text-white mb-4 animate-float">Pulsa Enter para Empezar</h2>
          <Button onClick={startGame} variant="default" className="pixel-art text-xl px-8 py-4 bg-primary text-primary-foreground">
            Empezar Partida
          </Button>
        </div>
      )}
      {gameState === 'paused' && (
        <div className="absolute inset-0 bg-black/50 z-10 flex flex-col items-center justify-center">
          <h2 className="text-4xl font-bold text-white mb-4">Pausado</h2>
          <Button onClick={() => setGameState('playing')} variant="default" className="pixel-art text-xl px-8 py-4 bg-primary text-primary-foreground">
            REANUDAR
          </Button>
        </div>
      )}
      {gameState === 'gameOver' && (
        <div className="absolute inset-0 bg-black/50 z-10 flex flex-col items-center justify-center">
          <h2 className="text-5xl font-bold text-white mb-2">Partida Terminada</h2>
          <p className="text-2xl text-white mb-4">Puntuación Final: <span className="text-primary font-bold">{score}</span></p>
          <Button onClick={startGame} variant="default" className="pixel-art text-xl px-8 py-4 bg-primary text-primary-foreground">
            Jugar de Nuevo
          </Button>
        </div>
      )}
      {gameState === 'gameWon' && (
        <div className="absolute inset-0 bg-black/50 z-10 flex flex-col items-center justify-center">
          <h2 className="text-5xl font-bold text-white mb-2">ERES EL MEJOR TUTOR!</h2>
          <Button onClick={startGame} variant="default" className="pixel-art text-xl px-8 py-4 bg-primary text-primary-foreground">
            Jugar de Nuevo
          </Button>
        </div>
      )}
      <div className="absolute top-4 left-4 z-20 pixel-art bg-background/80 px-4 py-2">
        <p className="text-2xl font-bold text-primary-foreground">Puntuación: {score}</p>
      </div>
      
      <Background offset={worldOffset} />
      
      <Character 
        position={characterPos} 
        state={characterState} 
        direction={direction}
        animationToggle={animationToggle} 
      />

      {!isFinalStage && obstacles.map(obs => (
        <Obstacle key={obs.id} obstacle={obs} offset={worldOffset} />
      ))}

      {isFinalStage && door && (
        <>
            <div
                className="absolute bg-white"
                style={{
                    left: door.x - worldOffset,
                    top: door.y,
                    width: door.width,
                    height: door.height,
                    boxShadow: '0 0 20px 10px white',
                    border: '2px solid #ccc'
                }}
            />
            <div
                className="absolute text-white font-bold text-lg pixel-art"
                style={{
                    left: door.x - worldOffset + door.width / 2 - 100,
                    top: door.y - 40,
                    width: 200,
                    textAlign: 'center',
                    textShadow: '2px 2px 4px #000'
                }}
            >
                DESPIDO PROCEDENTE
            </div>
        </>
      )}

      {/* Ground */}
      <div
        className="absolute bottom-0 left-0 w-full bg-accent"
        style={{ height: GAME_HEIGHT - GROUND_Y, borderTop: '4px solid hsl(var(--foreground))' }}
      ></div>
    </div>
  );
};

export default StickmanGame;
