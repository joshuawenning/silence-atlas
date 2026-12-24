import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

import BreathingToggle, { useBreathingPreference } from '../components/BreathingToggle';
import PresenceCount from '../components/PresenceCount';
import QuietLayout from '../layouts/QuietLayout';

type Verse = {
    number: number;
    text: string;
};

type Passage = {
    slug: string;
    reference: string;
    translation: string;
    verse: Verse;
    verses: Verse[];
    previous_slug: string | null;
    next_slug: string | null;
};

export default function Contemplate({ passage }: { passage: Passage | null }) {
    const [expanded, setExpanded] = useState(false);
    const breathing = useBreathingPreference();
    const canExpand = (passage?.verses.length ?? 0) > 1;

    return (
        <QuietLayout>
            <Head title={passage ? passage.reference : 'Contemplate'} />

            <section className="relative mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-6 py-16 text-center sm:px-10">
                {breathing.enabled ? (
                    <div
                        className="breath-orb pointer-events-none absolute h-64 w-64 rounded-full bg-ivory/10 blur-2xl"
                        aria-hidden="true"
                    />
                ) : null}

                {passage ? (
                    <article className="relative z-10 flex flex-col items-center gap-10">
                        <p className="text-xs tracking-[0.28em] text-mist uppercase">
                            {passage.reference}
                            <span className="mx-3 text-crimson">·</span>
                            {passage.translation}
                        </p>

                        <blockquote className="font-serif text-3xl leading-relaxed text-ivory sm:text-4xl sm:leading-relaxed">
                            {expanded
                                ? passage.verses.map((verse) => (
                                      <p key={verse.number} className="mb-6 last:mb-0">
                                          <span className="mr-3 align-super font-sans text-xs tracking-widest text-mist">
                                              {verse.number}
                                          </span>
                                          {verse.text}
                                      </p>
                                  ))
                                : passage.verse.text}
                        </blockquote>

                        {canExpand ? (
                            <button
                                type="button"
                                onClick={() => setExpanded((current) => !current)}
                                className="text-xs tracking-[0.22em] text-mist uppercase transition-colors hover:text-ivory"
                            >
                                {expanded ? 'Return to the verse' : 'Read the passage'}
                            </button>
                        ) : null}

                        <div className="flex items-center gap-8 text-xs tracking-[0.22em] text-mist uppercase">
                            {passage.previous_slug ? (
                                <Link href={`/?passage=${passage.previous_slug}`} className="hover:text-ivory">
                                    Previous
                                </Link>
                            ) : (
                                <span className="opacity-30">Previous</span>
                            )}
                            {passage.next_slug ? (
                                <Link href={`/?passage=${passage.next_slug}`} className="hover:text-ivory">
                                    Next
                                </Link>
                            ) : (
                                <span className="opacity-30">Next</span>
                            )}
                        </div>
                    </article>
                ) : (
                    <p className="font-serif text-2xl text-mist">The reading is not yet ready.</p>
                )}
            </section>

            <footer className="flex items-center justify-between px-6 py-8 sm:px-10">
                <PresenceCount />
                <BreathingToggle
                    enabled={breathing.enabled}
                    reducedMotion={breathing.reducedMotion}
                    onToggle={breathing.toggle}
                />
            </footer>
        </QuietLayout>
    );
}
