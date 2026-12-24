import { Form, Head } from '@inertiajs/react';

import BreathingToggle, { useBreathingPreference } from '../components/BreathingToggle';
import QuietLayout from '../layouts/QuietLayout';

const THEME_COPY: Record<string, string> = {
    all: 'Any reading in the atlas',
    stillness: 'Be still, and listen',
    rest: 'Lay the burden down',
    peace: 'Keep the heart quiet',
    waiting: 'Hope, and wait',
};

export default function Settings({ theme, themes }: { theme: string; themes: string[] }) {
    const breathing = useBreathingPreference();

    return (
        <QuietLayout>
            <Head title="Settings" />

            <section className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-6 py-16 sm:px-10">
                <p className="mb-4 text-xs tracking-[0.28em] text-mist uppercase">Settings</p>
                <h1 className="font-serif text-4xl text-ivory">A theme for the day</h1>
                <p className="mt-4 max-w-md text-base leading-8 text-mist">
                    The verse of the day follows this theme. Leave it open to receive any reading.
                </p>

                <Form action="/settings" method="post" className="mt-12 flex flex-col gap-4">
                    {({ processing }) => (
                        <>
                            {themes.map((item) => (
                                <label
                                    key={item}
                                    className="flex cursor-pointer items-start gap-4 border border-ivory/10 px-5 py-4"
                                >
                                    <input
                                        type="radio"
                                        name="theme"
                                        value={item}
                                        defaultChecked={item === theme}
                                        className="mt-1 accent-crimson"
                                    />
                                    <span>
                                        <span className="block text-sm tracking-[0.18em] text-ivory uppercase">
                                            {item}
                                        </span>
                                        <span className="mt-1 block text-sm text-mist">{THEME_COPY[item] ?? item}</span>
                                    </span>
                                </label>
                            ))}
                            <button
                                type="submit"
                                disabled={processing}
                                className="mt-4 self-start text-xs tracking-[0.22em] text-mist uppercase transition-colors hover:text-ivory"
                            >
                                Save theme
                            </button>
                        </>
                    )}
                </Form>

                <div className="mt-16 border-t border-ivory/10 pt-10">
                    <h2 className="font-serif text-3xl text-ivory">Animation</h2>
                    <p className="mt-4 max-w-md text-base leading-8 text-mist">
                        The breath can rest while you read. It stays still when the system asks for reduced motion.
                    </p>
                    <div className="mt-8">
                        <BreathingToggle
                            enabled={breathing.enabled}
                            reducedMotion={breathing.reducedMotion}
                            onToggle={breathing.toggle}
                        />
                    </div>
                </div>
            </section>
        </QuietLayout>
    );
}
