import { Form, Head, Link, usePage } from '@inertiajs/react';

import SaveVerseButton from '../components/SaveVerseButton';
import QuietLayout from '../layouts/QuietLayout';

type Moment = {
    id: number;
    slug: string;
    reference: string;
    verse_text: string;
    highlight: string | null;
    saved_at: string;
    href: string;
};

export default function Atlas({ moments }: { moments: Moment[] }) {
    const removed = usePage().flash.removed;
    const removedHighlight = usePage().flash.removed_highlight;
    const removedSlug = typeof removed === 'string' ? removed : null;
    const undoHighlight = typeof removedHighlight === 'string' ? removedHighlight : null;

    return (
        <QuietLayout>
            <Head title="Atlas" />

            <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center px-6 py-16 text-center sm:px-10">
                <p className="mb-6 text-xs tracking-[0.28em] text-mist uppercase">Personal atlas</p>
                <h1 className="font-serif text-4xl text-ivory">A constellation, later.</h1>
                <p className="mt-6 max-w-lg text-base leading-8 text-mist">
                    Saved verses rest here until they can appear as points of light.
                </p>

                <div className="relative mt-12 h-40 w-full max-w-xl" aria-hidden="true">
                    <span className="absolute top-8 left-[18%] h-1 w-1 rounded-full bg-ivory/40" />
                    <span className="absolute top-16 left-[46%] h-1.5 w-1.5 rounded-full bg-crimson/80" />
                    <span className="absolute top-10 left-[72%] h-1 w-1 rounded-full bg-ivory/30" />
                    <span className="absolute top-28 left-[32%] h-1 w-1 rounded-full bg-ivory/25" />
                    <span className="absolute top-24 left-[64%] h-1 w-1 rounded-full bg-ivory/35" />
                </div>

                {removedSlug ? (
                    <div className="mt-8 flex items-center gap-6 text-xs tracking-[0.22em] text-mist uppercase">
                        <p>Verse removed</p>
                        <Form action="/atlas" method="post">
                            {({ processing }) => (
                                <>
                                    <input type="hidden" name="slug" value={removedSlug} />
                                    {undoHighlight ? (
                                        <input type="hidden" name="highlight" value={undoHighlight} />
                                    ) : null}
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="text-ivory transition-colors hover:text-ivory/80"
                                    >
                                        Undo
                                    </button>
                                </>
                            )}
                        </Form>
                    </div>
                ) : null}

                {moments.length === 0 ? (
                    <p className="mt-8 text-xs tracking-[0.22em] text-mist uppercase">No moments saved yet</p>
                ) : (
                    <ul className="mt-10 flex w-full max-w-xl flex-col gap-8 text-left">
                        {moments.map((moment) => (
                            <li key={moment.id} className="border-t border-ivory/10 pt-6">
                                <div className="flex items-start justify-between gap-4">
                                    <p className="text-xs tracking-[0.22em] text-mist uppercase">{moment.reference}</p>
                                    <SaveVerseButton saved fields={{ slug: moment.slug }} />
                                </div>
                                <Link
                                    href={moment.href}
                                    className="mt-3 block font-serif text-2xl leading-relaxed text-ivory transition-colors hover:text-ivory/80"
                                >
                                    <VerseText text={moment.verse_text} highlight={moment.highlight} />
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}

                <Link
                    href="/"
                    className="mt-12 text-xs tracking-[0.22em] text-mist uppercase transition-colors hover:text-ivory"
                >
                    Return to the verse
                </Link>
            </section>
        </QuietLayout>
    );
}

function VerseText({ text, highlight }: { text: string; highlight: string | null }) {
    if (!highlight) {
        return text;
    }

    const start = text.indexOf(highlight);
    if (start === -1) {
        return text;
    }

    return (
        <>
            {text.slice(0, start)}
            <span className="rounded-sm bg-ivory/10 px-1">{highlight}</span>
            {text.slice(start + highlight.length)}
        </>
    );
}
