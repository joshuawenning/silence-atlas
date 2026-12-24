import { useEffect, useState } from 'react';

function formatNow(date: Date) {
    return new Intl.DateTimeFormat(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    }).format(date);
}

export default function LocalClock() {
    const [now, setNow] = useState<string | null>(null);

    useEffect(() => {
        const tick = () => setNow(formatNow(new Date()));
        tick();
        const timer = window.setInterval(tick, 1000);

        return () => window.clearInterval(timer);
    }, []);

    return (
        <time className="text-xs tracking-[0.18em] text-mist uppercase" dateTime={now ?? undefined}>
            {now ?? ''}
        </time>
    );
}
