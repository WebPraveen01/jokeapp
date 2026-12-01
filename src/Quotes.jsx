import { useState, useEffect } from "react";
import './Quotes.css';

export default function Quotes() {

    const [randomJoke, setRandomJoke] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchJoke = async () => {
        try {
            setLoading(true);
            setError(null);

            const response = await fetch(
                'https://v2.jokeapi.dev/joke/Any?type=single'
            );

            if (!response.ok) {
                throw new Error("Failed to fetch joke");
            }

            const data = await response.json();
            if (data.error || typeof data.joke !== "string") {
                throw new Error("Invalid joke response");
            }
            setRandomJoke(data);

        } catch (err) {
            setError("Could not fetch a joke. Try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJoke();
    }, []);

    return (
        <div className="wrapper">

            <h1>Random Joke</h1>

            <p>Click the button to fetch a fresh one.</p>

            <button
                type="button"
                onClick={fetchJoke}
                disabled={loading}
            >
                {loading ? "Fetching..." : "Fetch joke"}
            </button>

            {error && <p>{error}</p>}

            {loading && <p>Fetching...</p>}

            {randomJoke && (
                <div>
                    <p>{randomJoke.joke}</p>
                </div>
            )}

        </div>
    );
}
