import { useEffect, useState } from 'react';

const STORAGE_KEY = 'silence-atlas.breathing';

export function useBreathingPreference() {
    const [enabled, setEnabled] = useState(true);
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        const stored = window.localStorage.getItem(STORAGE_KEY);

        setReducedMotion(media.matches);
        setEnabled(!media.matches && stored !== 'off');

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
            className="flex items-center gap-3 text-xs tracking-[0.22em] text-ivory uppercase transition-colors hover:text-ivory disabled:cursor-default disabled:opacity-50"
            aria-pressed={enabled}
            aria-label={enabled ? 'Turn animation off' : 'Turn animation on'}
        >
            <span
                className={`inline-block h-3 w-3 rounded-full border ${
                    enabled ? 'border-crimson bg-crimson/80' : 'border-mist bg-transparent'
                }`}
                aria-hidden="true"
            />
            <span className="inline-block w-7 text-left">{enabled ? 'On' : 'Off'}</span>
        </button>
    );
}
