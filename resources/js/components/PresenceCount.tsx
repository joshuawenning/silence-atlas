import { useEchoPresence } from '@laravel/echo-react';
import { useEffect, useState } from 'react';

type Member = {
    id: string;
};

function LivePresenceCount() {
    const [count, setCount] = useState<number | null>(null);
    const { channel } = useEchoPresence('contemplation');

    useEffect(() => {
        const presence = channel();

        presence
            ?.here((members: Member[]) => setCount(members.length))
            .joining(() => setCount((current) => (current ?? 0) + 1))
            .leaving(() => setCount((current) => Math.max((current ?? 1) - 1, 0)));
    }, [channel]);

    if (count === null) {
        return <p className="text-xs tracking-[0.22em] text-mist uppercase">Presence quiet</p>;
    }

    const label = count === 1 ? '1 person contemplating' : `${count} people contemplating`;

    return (
        <p className="flex items-center gap-2 text-xs tracking-[0.22em] text-mist uppercase">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-crimson" aria-hidden="true" />
            {label}
        </p>
    );
}

export default function PresenceCount() {
    if (!import.meta.env.VITE_REVERB_APP_KEY) {
        return <p className="text-xs tracking-[0.22em] text-mist uppercase">Presence quiet</p>;
    }

    return <LivePresenceCount />;
}
