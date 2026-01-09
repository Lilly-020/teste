
import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-4">
          <span className="font-bold text-lg font-headline">Emanuel Victor</span>
          <span className="hidden sm:inline-block text-sm text-muted-foreground border-l border-border/40 pl-4">
            +10.000 projetos em 6 anos de experiência
          </span>
        </div>
      </div>
    </header>
  );
}
