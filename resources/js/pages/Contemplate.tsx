import { Form, Head, Link } from '@inertiajs/react';
import { useState } from 'react';

import BreathingToggle, { useBreathingPreference } from '../components/BreathingToggle';
import LocalClock from '../components/LocalClock';
import PresenceCount from '../components/PresenceCount';
import QuietLayout from '../layouts/QuietLayout';

type Verse = {
    number: number;
    text: string;
};

type ContextVerse = Verse & {
    featured: boolean;
};

type Passage = {
    slug: string;
    reference: string;
    translation: string;
    book_slug: string;
    chapter: number;
    verse: Verse;
    verses: Verse[];
    context: ContextVerse[];
};

export default function Contemplate({
    passage,
    theme,
    saved,
}: {
    passage: Passage | null;
    theme: string;
    saved: boolean;
}) {
    const [expanded, setExpanded] = useState(false);
    const breathing = useBreathingPreference();

    return (
        <QuietLayout>
            <Head title={passage ? passage.reference : 'Contemplate'} />

            <section className="relative mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-6 py-16 text-center sm:px-10">
                {breathing.enabled ? (
                    <div
                        className="pointer-events-none absolute inset-0 flex items-center justify-center"
                        aria-hidden="true"
                    >
                        <div className="breath-orb h-72 w-72 rounded-full border border-ivory/25 bg-ivory/10 shadow-[0_0_80px_rgba(246,244,241,0.12)]" />
                    </div>
                ) : null}

                {passage ? (
                    <article className="relative z-10 flex flex-col items-center gap-10">
                        <p className="text-xs tracking-[0.28em] text-mist uppercase">
                            Verse of the day
                            {theme !== 'all' ? (
                                <>
                                    <span className="mx-3 text-crimson">·</span>
                                    {theme}
                                </>
                            ) : null}
                        </p>
                        <p className="text-xs tracking-[0.28em] text-mist uppercase">
                            {passage.reference}
                            <span className="mx-3 text-crimson">·</span>
                            {passage.translation}
                        </p>

                        <blockquote
                            className={`font-serif text-3xl leading-relaxed text-ivory sm:text-4xl sm:leading-relaxed ${
                                expanded ? 'passage-reveal' : ''
                            }`}
                        >
                            {expanded
                                ? passage.context.map((verse) => (
                                      <p
                                          key={verse.number}
                                          className={`mb-6 last:mb-0 ${verse.featured ? 'text-ivory' : 'text-mist'}`}
                                      >
                                          <span className="mr-3 align-super font-sans text-xs tracking-widest text-mist">
                                              {verse.number}
                                          </span>
                                          {verse.featured ? (
                                              <span className="rounded-sm bg-ivory/10 px-1">{verse.text}</span>
                                          ) : (
                                              verse.text
                                          )}
                                      </p>
                                  ))
                                : passage.verse.text}
                        </blockquote>

                        <div className="flex items-center gap-8">
                            <button
                                type="button"
                                onClick={() => setExpanded((current) => !current)}
                                className="text-xs tracking-[0.22em] text-mist uppercase transition-colors hover:text-ivory"
                            >
                                {expanded ? 'Hide context' : 'Reveal context'}
                            </button>
                            <Form action="/atlas" method={saved ? 'delete' : 'post'}>
                                {({ processing }) => (
                                    <>
                                        <input type="hidden" name="slug" value={passage.slug} />
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            aria-pressed={saved}
                                            aria-label={saved ? 'Unsave verse' : 'Save verse'}
                                            className="text-mist transition-colors hover:text-ivory"
                                        >
                                            <svg
                                                viewBox="0 0 24 24"
                                                className="h-5 w-5"
                                                fill={saved ? 'currentColor' : 'none'}
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                aria-hidden="true"
                                            >
                                                <path d="M7 4.75h10a.75.75 0 0 1 .75.75v14.1l-5.75-3.2-5.75 3.2V5.5A.75.75 0 0 1 7 4.75Z" />
                                            </svg>
                                        </button>
                                    </>
                                )}
                            </Form>
                        </div>
                        <Link
                            href="/bible"
                            className="text-xs tracking-[0.22em] text-mist uppercase transition-colors hover:text-ivory"
                        >
                            Read the whole Bible
                        </Link>
                    </article>
                ) : (
                    <p className="font-serif text-2xl text-mist">The reading is not yet ready.</p>
                )}
            </section>

            <footer className="flex items-center justify-between px-6 py-8 sm:px-10">
                <div className="flex flex-col gap-2">
                    <LocalClock />
                    <PresenceCount />
                </div>
                <BreathingToggle
                    enabled={breathing.enabled}
                    reducedMotion={breathing.reducedMotion}
                    onToggle={breathing.toggle}
                />
            </footer>
        </QuietLayout>
    );
}
