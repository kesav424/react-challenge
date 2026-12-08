'use client'; // Error components must always be Client Components

export default function Error({
    error,
    reset,
}: {
    error: Error;
    reset: () => void;
}) {
    return (
        <div>
            <p>Something went wrong: {error.message}</p>
            <button onClick={() => reset()}>Try again</button>
        </div>
    );
}
