import { Form, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function SaveVerseButton({
    saved,
    fields,
}: {
    saved: boolean;
    fields: Record<string, string | number>;
}) {
    const status = usePage().props.status;
    const [kept, setKept] = useState(false);

    useEffect(() => {
        if (saved && status === 'Verse saved.') {
            setKept(true);
        }
    }, [saved, status]);

    return (
        <Form action="/atlas" method={saved ? 'delete' : 'post'} options={{ preserveScroll: true }}>
            {({ processing }) => (
                <>
                    {Object.entries(fields).map(([name, value]) => (
                        <input key={name} type="hidden" name={name} value={value} />
                    ))}
                    <button
                        type="submit"
                        disabled={processing}
                        aria-pressed={saved}
                        aria-label={saved ? 'Unsave verse' : 'Save verse'}
                        onMouseDown={(event) => event.preventDefault()}
                        className={`text-mist transition-colors hover:text-ivory ${kept ? 'bookmark-keep' : ''}`}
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
    );
}
