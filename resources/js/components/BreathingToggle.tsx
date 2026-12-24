import { useEffect, useState } from 'react';

const STORAGE_KEY = 'silence-atlas.breathing';

export function useBreathingPreference() {
    const [enabled, setEnabled] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        const stored = window.localStorage.getItem(STORAGE_KEY);

        setReducedMotion(media.matches);
        setEnabled(stored === 'on' && !media.matches);

        const onChange = () => {
            setReducedMotion(media.matches);
            if (media.matches) {
                setEnabled(false);
            }
        };

        media.addEventListener('change', onChange);

        return () => media.removeEventListener('change', onChange);
    }, []);

    const toggle = () => {
        if (reducedMotion) {
            return;
        }

        setEnabled((current) => {
            const next = !current;
            window.localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off');
            return next;
        });
    };

    return { enabled: enabled && !reducedMotion, reducedMotion, toggle };
}

export default function BreathingToggle({
    enabled,
    reducedMotion,
    onToggle,
}: {
    enabled: boolean;
    reducedMotion: boolean;
    onToggle: () => void;
}) {
    return (
        <button
            type="button"
            onClick={onToggle}
            disabled={reducedMotion}
            className="text-xs tracking-[0.22em] text-mist uppercase transition-colors hover:text-ivory disabled:cursor-default disabled:opacity-50"
            aria-pressed={enabled}
        >
            Breath {enabled ? 'on' : 'off'}
        </button>
    );
}
