import { Head, Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';

import SaveVerseButton from '../../components/SaveVerseButton';
import { selectedTextWithin, selectedVerseNumbers } from '../../components/verseSelection';
import QuietLayout from '../../layouts/QuietLayout';

type Verse = {
    number: number;
    text: string;
};

export default function BibleChapter({
    book,
    slug,
    chapter,
    verses,
    translation,
    previous,
    next,
    saved,
    highlights: keptHighlights,
}: {
    book: string;
    slug: string;
    chapter: number;
    verses: Verse[];
    translation: string;
    previous: number | null;
    next: number | null;
    saved: number[];
    highlights: Record<string, string>;
}) {
    const [target, setTarget] = useState('');
    const [highlighted, setHighlighted] = useState<number[]>([]);
    const [highlights, setHighlights] = useState<Record<number, string>>({});

    useEffect(() => {
        const syncTarget = () => {
            const id = window.location.hash.replace(/^#/, '');
            setTarget(id);
            if (id) {
                document.getElementById(id)?.scrollIntoView({ block: 'center' });
            }
        };

        syncTarget();
        window.addEventListener('hashchange', syncTarget);

        return () => window.removeEventListener('hashchange', syncTarget);
    }, [slug, chapter, verses]);

    useEffect(() => {
        const syncHighlight = () => {
            const numbers = selectedVerseNumbers();
            const next: Record<number, string> = {};

            for (const number of numbers) {
                const text = selectedTextWithin(number);
                if (text) {
                    next[number] = text;
                }
            }

            setHighlighted(numbers);
            setHighlights(next);
        };

        document.addEventListener('selectionchange', syncHighlight);

        return () => document.removeEventListener('selectionchange', syncHighlight);
    }, []);

    return (
        <QuietLayout>
            <Head title={`${book} ${chapter}`} />

            <section className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 py-16 sm:px-10">
                <Link
                    href={`/bible/${slug}`}
                    className="text-xs tracking-[0.22em] text-mist uppercase hover:text-ivory"
                >
                    {book}
                </Link>
                <p className="mt-8 text-xs tracking-[0.28em] text-mist uppercase">
                    {book} {chapter}
                    <span className="mx-3 text-crimson">·</span>
                    {translation}
                </p>

                <div className="mt-10 flex flex-col gap-6">
                    {verses.map((verse) => {
                        const kept = saved.includes(verse.number);
                        const focused = target === `verse-${verse.number}`;
                        const showBookmark = highlighted.includes(verse.number);
                        const keptHighlight = keptHighlights[String(verse.number)] ?? null;

                        return (
                            <div
                                key={verse.number}
                                id={`verse-${verse.number}`}
                                data-verse={verse.number}
                                className="flex scroll-mt-24 items-start gap-4"
                            >
                                <p className="flex-1 font-serif text-2xl leading-relaxed text-ivory">
                                    <span className="mr-3 align-super font-sans text-xs tracking-widest text-mist">
                                        {verse.number}
                                    </span>
                                    <span data-verse-text>
                                        <MarkedVerse text={verse.text} highlight={keptHighlight} focused={focused} />
                                    </span>
                                </p>
                                <div className="flex h-5 w-5 shrink-0 items-start justify-center">
                                    {showBookmark ? (
                                        <SaveVerseButton
                                            saved={kept}
                                            fields={{
                                                book_slug: slug,
                                                chapter,
                                                verse: verse.number,
                                                ...(highlights[verse.number]
                                                    ? { highlight: highlights[verse.number] }
                                                    : {}),
                                            }}
                                        />
                                    ) : null}
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-12 flex items-center justify-between text-xs tracking-[0.22em] text-mist uppercase">
                    {previous ? (
                        <Link href={`/bible/${slug}/${previous}`} className="hover:text-ivory">
                            Previous chapter
                        </Link>
                    ) : (
                        <span />
                    )}
                    {next ? (
                        <Link href={`/bible/${slug}/${next}`} className="hover:text-ivory">
                            Next chapter
                        </Link>
                    ) : (
                        <span />
                    )}
                </div>
            </section>
        </QuietLayout>
    );
}

function MarkedVerse({ text, highlight, focused }: { text: string; highlight: string | null; focused: boolean }) {
    const start = highlight ? text.indexOf(highlight) : -1;

    if (!highlight || start === -1) {
        return focused ? <span className="rounded-sm bg-ivory/10 px-1">{text}</span> : text;
    }

    return (
        <>
            {text.slice(0, start)}
            <span className="rounded-sm bg-ivory/10 px-1">{highlight}</span>
            {text.slice(start + highlight.length)}
        </>
    );
}
