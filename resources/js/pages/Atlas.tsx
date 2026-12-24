import { Head } from '@inertiajs/react';

import QuietLayout from '../layouts/QuietLayout';

type Moment = {
    id: number;
    verse_number: number | null;
    note: string | null;
    saved_at: string;
};

export default function Atlas({ moments }: { moments: Moment[] }) {
    return (
        <QuietLayout>
            <Head title="Atlas" />

            <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 py-16 text-center sm:px-10">
                <p className="mb-6 text-xs tracking-[0.28em] text-mist uppercase">Personal atlas</p>
                <h1 className="font-serif text-4xl text-ivory">A constellation, later.</h1>
                <p className="mt-6 max-w-lg text-base leading-8 text-mist">
                    Saved verses and quiet moments will appear here as points of light. The record is ready; the sky is
                    still empty.
                </p>

                <div className="relative mt-16 h-64 w-full max-w-xl" aria-hidden="true">
                    <span className="absolute top-10 left-[18%] h-1 w-1 rounded-full bg-ivory/40" />
                    <span className="absolute top-24 left-[46%] h-1.5 w-1.5 rounded-full bg-crimson/80" />
                    <span className="absolute top-16 left-[72%] h-1 w-1 rounded-full bg-ivory/30" />
                    <span className="absolute top-40 left-[32%] h-1 w-1 rounded-full bg-ivory/25" />
                    <span className="absolute top-44 left-[64%] h-1 w-1 rounded-full bg-ivory/35" />
                </div>

                <p className="mt-8 text-xs tracking-[0.22em] text-mist uppercase">
                    {moments.length === 0
                        ? 'No moments saved yet'
                        : `${moments.length} saved ${moments.length === 1 ? 'moment' : 'moments'}`}
                </p>
            </section>
        </QuietLayout>
    );
}
