import QuietLayout from '../layouts/QuietLayout';

interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    return (
        <QuietLayout>
            <div className="flex flex-1 items-center justify-center px-6">
                <main className="flex items-center gap-4 text-mist">
                    <span className="border-r border-ivory/10 pr-4 text-lg font-medium text-ivory">{error.status}</span>
                    <p className="text-sm">{error.message}</p>
                </main>
            </div>
        </QuietLayout>
    );
}
