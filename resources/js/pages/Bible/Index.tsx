import { Head, Link } from '@inertiajs/react';

import QuietLayout from '../../layouts/QuietLayout';

type Book = {
    slug: string;
    name: string;
    chapters: number;
};

export default function BibleIndex({ books, translation }: { books: Book[]; translation: string }) {
    return (
        <QuietLayout>
            <Head title="Bible" />

            <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 py-16 sm:px-10">
                <p className="text-xs tracking-[0.28em] text-mist uppercase">{translation}</p>
                <h1 className="mt-4 font-serif text-4xl text-ivory">The whole Bible</h1>
                <p className="mt-4 max-w-lg text-base leading-8 text-mist">
                    Open any book and read the passage in its full setting.
                </p>

                <ul className="mt-12 grid gap-3 sm:grid-cols-2">
                    {books.map((book) => (
                        <li key={book.slug}>
                            <Link
                                href={`/bible/${book.slug}`}
                                className="flex items-baseline justify-between border-b border-ivory/10 py-3 text-ivory transition-colors hover:text-ivory"
                            >
                                <span className="font-serif text-xl">{book.name}</span>
                                <span className="text-xs tracking-[0.18em] text-mist uppercase">{book.chapters}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>
        </QuietLayout>
    );
}
