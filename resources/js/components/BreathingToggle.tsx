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
            role="switch"
            onClick={onToggle}
            disabled={reducedMotion}
            className="inline-flex items-center disabled:cursor-default disabled:opacity-50"
            aria-checked={enabled}
            aria-label={enabled ? 'Turn animation off' : 'Turn animation on'}
        >
            <span
                className={`relative inline-flex h-6 w-11 items-center rounded-full border transition-colors ${
                    enabled ? 'border-crimson bg-crimson/80' : 'border-mist/70 bg-transparent'
                }`}
                aria-hidden="true"
            >
                <span
                    className={`inline-block h-4 w-4 rounded-full bg-ivory transition-transform ${
                        enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                />
            </span>
        </button>
    );
}
