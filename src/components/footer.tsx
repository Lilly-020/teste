
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full border-t border-border/40">
      <div className="container flex h-24 items-center justify-center py-10">
        <p className="text-center text-sm leading-loose text-muted-foreground">
          © {new Date().getFullYear()} Emanuel Victor. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
