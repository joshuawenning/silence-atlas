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
                    <NavLink href="/settings">
                        <span className="sr-only">Settings</span>
                        <svg
                            viewBox="0 0 24 24"
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            aria-hidden="true"
                        >
                            <path d="M12 15.25A3.25 3.25 0 1 0 12 8.75a3.25 3.25 0 0 0 0 6.5Z" />
                            <path d="M19.4 13.1a7.6 7.6 0 0 0 .05-2.2l1.7-1.32-1.6-2.78-2.02.8a7.7 7.7 0 0 0-1.9-1.1L15.2 4h-3.2l-.43 2.5a7.7 7.7 0 0 0-1.9 1.1l-2.02-.8-1.6 2.78 1.7 1.32a7.6 7.6 0 0 0 0 2.2L6.05 14.4l1.6 2.78 2.02-.8a7.7 7.7 0 0 0 1.9 1.1L12 20h3.2l.43-2.5a7.7 7.7 0 0 0 1.9-1.1l2.02.8 1.6-2.78-1.75-1.32Z" />
                        </svg>
                    </NavLink>
                </nav>
            </header>
            <main className="flex flex-1 flex-col">{children}</main>
        </div>
    );
}
