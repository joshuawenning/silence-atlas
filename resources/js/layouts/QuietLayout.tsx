import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

export default function QuietLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-screen flex-col bg-charcoal text-ivory">
            <header className="flex items-center justify-between px-6 py-8 sm:px-10">
                <Link href="/" className="font-serif text-xl tracking-wide text-ivory">
                    Silence Atlas
                </Link>
                <nav className="flex items-center gap-6 text-sm tracking-[0.18em] text-mist uppercase">
                    <Link href="/" className="transition-colors hover:text-ivory">
                        Contemplate
                    </Link>
                    <Link href="/atlas" className="transition-colors hover:text-ivory">
                        Atlas
                    </Link>
                    <Link href="/settings" className="transition-colors hover:text-ivory">
                        Settings
                    </Link>
                </nav>
            </header>
            <main className="flex flex-1 flex-col">{children}</main>
        </div>
    );
}
