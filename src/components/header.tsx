import { Gamepad2 } from 'lucide-react';

export function Header() {
  return (
    <header className="py-4 border-b border-border/50 shadow-lg shadow-primary/5">
      <div className="container mx-auto flex items-center gap-3">
        <Gamepad2 className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold font-headline text-gray-100">
          Valu<span className="text-primary">Track</span>
        </h1>
      </div>
    </header>
  );
}
