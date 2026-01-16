import StickmanGame from '@/components/game/StickmanGame';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 overflow-hidden">
      <div className="text-center mb-4">
        <div className="bg-primary py-2 px-6 rounded-md inline-block mb-2" style={{boxShadow: '3px 3px 0px hsl(var(--accent))'}}>
            <h1 className="text-5xl font-bold font-headline text-primary-foreground" style={{ textShadow: '3px 3px 0px hsl(var(--accent))' }}>
            ¡EL MEJOR TUTOR DEL MUNDO!
            </h1>
        </div>
        <p className="text-muted-foreground font-semibold">
          Usa las flechas [↑ → ↓ ←] para saltar, moverte y agacharte. ¡EVITA TUS RESPONSABILIDADES!
        </p>
      </div>
      <StickmanGame />
    </main>
  );
}
