import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

function NavLink({ href, children }: { href: string; children: ReactNode }) {
    const { url } = usePage();
    const current = href === '/' ? url === '/' : url.startsWith(href);

    return (
        <Link
            href={href}
            aria-current={current ? 'page' : undefined}
            className={`whitespace-nowrap border-b pb-1 transition-colors hover:text-ivory ${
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
                    <NavLink href="/bible">Bible</NavLink>
                    <NavLink href="/atlas">Atlas</NavLink>
                    <NavLink href="/settings">
                        <span className="sr-only">Settings</span>
                        <svg
                            viewBox="0 0 24 24"
                            className="h-5 w-5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <circle cx="12" cy="12" r="3.15" />
                            <path d="M10.49 2.92h3.02l1.23 2.47 2.61-.88 2.14 2.14-.88 2.61 2.47 1.23v3.02l-2.47 1.23.88 2.61-2.14 2.14-2.61-.88-1.23 2.47h-3.02l-1.23-2.47-2.61.88-2.14-2.14.88-2.61-2.47-1.23v-3.02l2.47-1.23-.88-2.61 2.14-2.14 2.61.88z" />
                        </svg>
                    </NavLink>
                </nav>
            </header>
            <main className="flex flex-1 flex-col">{children}</main>
        </div>
    );
}
