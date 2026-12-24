import { Head, Link } from '@inertiajs/react';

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
}: {
    book: string;
    slug: string;
    chapter: number;
    verses: Verse[];
    translation: string;
    previous: number | null;
    next: number | null;
}) {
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
                    {verses.map((verse) => (
                        <p key={verse.number} className="font-serif text-2xl leading-relaxed text-ivory">
                            <span className="mr-3 align-super font-sans text-xs tracking-widest text-mist">
                                {verse.number}
                            </span>
                            {verse.text}
                        </p>
                    ))}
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
