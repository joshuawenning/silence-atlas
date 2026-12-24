import { Head, Link } from '@inertiajs/react';

import QuietLayout from '../../layouts/QuietLayout';

export default function BibleBook({
    book,
    slug,
    chapters,
    translation,
}: {
    book: string;
    slug: string;
    chapters: number[];
    translation: string;
}) {
    return (
        <QuietLayout>
            <Head title={book} />

            <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 py-16 sm:px-10">
                <Link href="/bible" className="text-xs tracking-[0.22em] text-mist uppercase hover:text-ivory">
                    The whole Bible
                </Link>
                <p className="mt-8 text-xs tracking-[0.28em] text-mist uppercase">{translation}</p>
                <h1 className="mt-4 font-serif text-4xl text-ivory">{book}</h1>

                <ol className="mt-12 grid grid-cols-4 gap-3 sm:grid-cols-6">
                    {chapters.map((chapter) => (
                        <li key={chapter}>
                            <Link
                                href={`/bible/${slug}/${chapter}`}
                                className="flex h-12 items-center justify-center border border-ivory/10 text-sm text-mist transition-colors hover:text-ivory"
                            >
                                {chapter}
                            </Link>
                        </li>
                    ))}
                </ol>
            </section>
        </QuietLayout>
    );
}
