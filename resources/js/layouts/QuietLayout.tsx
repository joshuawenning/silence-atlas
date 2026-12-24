import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState, type ReactNode } from 'react';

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
    const status = usePage().props.status;
    const [notice, setNotice] = useState<string | null>(null);

    useEffect(() => {
        if (status !== 'Verse saved.') {
            setNotice(null);
            return;
        }

        setNotice('Verse saved');
        const timer = window.setTimeout(() => setNotice(null), 2400);

        return () => window.clearTimeout(timer);
    }, [status]);

    return (
        <div className="flex min-h-screen flex-col bg-charcoal text-ivory">
            <header className="flex items-center justify-between gap-2 px-3 py-6 sm:gap-6 sm:px-10 sm:py-8">
                <Link href="/" className="shrink-0 font-serif text-sm tracking-wide text-ivory sm:text-xl">
                    Silence Atlas
                </Link>
                <nav className="flex min-w-0 items-center gap-2 text-[0.58rem] tracking-[0.08em] uppercase sm:gap-6 sm:text-sm sm:tracking-[0.18em]">
                    <NavLink href="/">Contemplate</NavLink>
                    <NavLink href="/bible">Bible</NavLink>
                    <NavLink href="/atlas">Atlas</NavLink>
                    <NavLink href="/settings">
                        <span className="sr-only">Settings</span>
                        <svg
                            viewBox="0 0 24 24"
                            className="h-4 w-4 sm:h-5 sm:w-5"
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
            {notice ? (
                <p
                    role="status"
                    className="saved-notice pointer-events-none fixed bottom-8 left-1/2 -translate-x-1/2 text-xs tracking-[0.22em] text-mist uppercase"
                >
                    {notice}
                </p>
            ) : null}
        </div>
    );
}
