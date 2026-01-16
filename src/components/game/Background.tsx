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

const javaCodeSnippets = [
    <pre key="code1" className="text-white font-mono text-[10px] p-1 whitespace-pre-wrap leading-tight">
      <span style={{ color: '#cf8e6d' }}>public</span> <span style={{ color: '#6dcfce' }}>class</span> <span style={{ color: '#e6d381' }}>Tutor</span> {'{'}<br />
      {'  '}<span style={{ color: '#cf8e6d' }}>private</span> <span style={{ color: '#e6d381' }}>String</span> name;<br />
      {'  '}<span style={{ color: '#cf8e6d' }}>public</span> <span style={{ color: '#e6d381' }}>Tutor</span>() {'{'}<br />
      {'    '}name = <span style={{ color: '#9ed9a0' }}>"The Best"</span>;<br />
      {'  '}{'}'}<br />
      {'}'}
    </pre>,
    <pre key="code2" className="text-white font-mono text-[10px] p-1 whitespace-pre-wrap leading-tight">
      <span style={{ color: '#cf8e6d' }}>for</span> (<span style={{ color: '#6dcfce' }}>int</span> i = <span style={{ color: '#8aadf4' }}>1</span>; i &lt;= <span style={{ color: '#8aadf4' }}>5</span>; i++) {'{'}<br />
      {'  '}<span style={{ color: '#e6d381' }}>System</span>.out.println(<span style={{ color: '#9ed9a0' }}>"Jump "</span> + i);<br />
      {'}'}
    </pre>,
    <pre key="code3" className="text-white font-mono text-[10px] p-1 whitespace-pre-wrap leading-tight">
      <span style={{ color: '#d8baff' }}>@Override</span><br/>
      <span style={{ color: '#cf8e6d' }}>public</span> <span style={{ color: '#e6d381' }}>String</span> toString() {'{'}<br/>
      {'  '}<span style={{ color: '#cf8e6d' }}>return</span> <span style={{ color: '#9ed9a0' }}>"Game Over"</span>;<br/>
      {'}'}
    </pre>,
];

const Chalkboard = React.memo(({ index }: { index: number }) => {
    const codeSnippet = javaCodeSnippets[index % javaCodeSnippets.length];
    return (
        <div
        className="absolute"
        style={{
            left: index * 400,
            bottom: GAME_HEIGHT - GROUND_Y + 180,
            width: '180px',
            height: '100px',
            backgroundColor: '#2E4035',
            border: '6px solid #8B4513',
            overflow: 'hidden',
            padding: '4px'
        }}
        >
        {codeSnippet}
        </div>
    );
});

const TrashCan = React.memo(({ index }: { index: number }) => (
    <div
        className="absolute"
        style={{
        left: index * 280,
        bottom: GAME_HEIGHT - GROUND_Y,
        width: '40px',
        height: '60px',
        backgroundColor: '#808080',
        border: '2px solid hsl(var(--foreground))',
        }}
    >
         <div className="w-full h-2 bg-black/20"></div>
    </div>
));

const Bookshelf = React.memo(({ index }: { index: number }) => (
    <div
        className="absolute"
        style={{
            left: index * 450,
            bottom: GAME_HEIGHT - GROUND_Y,
            width: '80px',
            height: '150px',
            backgroundColor: '#A0522D',
            border: '2px solid hsl(var(--foreground))',
        }}
    >
        <div className="w-full h-1 bg-black/40 absolute top-[30px]"></div>
        <div className="w-full h-1 bg-black/40 absolute top-[60px]"></div>
        <div className="w-full h-1 bg-black/40 absolute top-[90px]"></div>
        <div className="w-full h-1 bg-black/40 absolute top-[120px]"></div>
        {/* Books */}
        <div style={{position: 'absolute', left: 10, bottom: 93, width: 10, height: 25, backgroundColor: 'red' }}></div>
        <div style={{position: 'absolute', left: 22, bottom: 93, width: 10, height: 25, backgroundColor: 'blue' }}></div>
        <div style={{position: 'absolute', left: 34, bottom: 93, width: 10, height: 25, backgroundColor: 'green' }}></div>

        <div style={{position: 'absolute', left: 10, bottom: 63, width: 10, height: 25, backgroundColor: 'yellow' }}></div>
        <div style={{position: 'absolute', left: 22, bottom: 63, width: 10, height: 25, backgroundColor: 'purple' }}></div>

        <div style={{position: 'absolute', left: 10, bottom: 33, width: 10, height: 25, backgroundColor: 'orange' }}></div>
    </div>
));


const Background = ({ offset }: BackgroundProps) => {
  const bgWidth = GAME_WIDTH * 3;
  const numLockers = 40;
  const numChalkboards = 6;
  const numTrashCans = 10;
  const numBookshelves = 6;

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
        {Array.from({ length: numTrashCans }).map((_, i) => (
            <TrashCan key={`trashcan-${i}`} index={i} />
        ))}
        {Array.from({ length: numBookshelves }).map((_, i) => (
            <Bookshelf key={`bookshelf-${i}`} index={i} />
        ))}
      </div>
      <div className='w-full h-full absolute' style={{ left: bgWidth }}>
        {Array.from({ length: numChalkboards }).map((_, i) => (
            <Chalkboard key={`chalk-2-${i}`} index={i} />
        ))}
        {Array.from({ length: numLockers }).map((_, i) => (
            <Locker key={`locker-2-${i}`} index={i} />
        ))}
        {Array.from({ length: numTrashCans }).map((_, i) => (
            <TrashCan key={`trashcan-2-${i}`} index={i} />
        ))}
        {Array.from({ length: numBookshelves }).map((_, i) => (
            <Bookshelf key={`bookshelf-2-${i}`} index={i} />
        ))}
      </div>
    </div>
  );
};

export default React.memo(Background);
