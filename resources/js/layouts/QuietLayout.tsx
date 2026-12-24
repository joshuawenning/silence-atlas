import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

function NavLink({ href, children }: { href: string; children: ReactNode }) {
    const { url } = usePage();
    const current = href === '/' ? url === '/' : url.startsWith(href);

    return (
        <Link
            href={href}
            aria-current={current ? 'page' : undefined}
            className={`border-b pb-1 transition-colors hover:text-ivory ${
                current ? 'border-crimson text-ivory' : 'border-transparent text-mist'
            }`}
        >
            {children}
        </Link>
    );
}

export default function QuietLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-screen flex-col bg-charcoal text-ivory">
            <header className="flex items-center justify-between px-6 py-8 sm:px-10">
                <Link href="/" className="font-serif text-xl tracking-wide text-ivory">
                    Silence Atlas
                </Link>
                <nav className="flex items-center gap-6 text-sm tracking-[0.18em] uppercase">
                    <NavLink href="/">Contemplate</NavLink>
                    <NavLink href="/atlas">Atlas</NavLink>
                    <NavLink href="/settings">Settings</NavLink>
                </nav>
            </header>
            <main className="flex flex-1 flex-col">{children}</main>
        </div>
    );
}
