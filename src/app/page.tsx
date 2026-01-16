import StickmanGame from '@/components/game/StickmanGame';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 overflow-hidden">
      <div className="text-center mb-4">
        <h1 className="text-5xl font-bold font-headline mb-2 text-primary-foreground" style={{ textShadow: '3px 3px 0px hsl(var(--accent))' }}>
          ¡EL MEJOR TUTOR DEL MUNDO!
        </h1>
        <p className="text-muted-foreground font-semibold">
          Usa las flechas [↑ → ↓ ←] para saltar, moverte y agacharte. ¡Evita las cajas de texto!
        </p>
      </div>
      <StickmanGame />
    </main>
  );
}
