import { useState } from "react";

function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchJoke = async () => {
    setLoading(true);
    setError(false);
    setJoke(null);

    try {
      const response = await fetch(
        "https://v2.jokeapi.dev/joke/Any?type=single"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch joke");
      }

      const data = await response.json();

      if (data.error) {
        throw new Error("Failed to fetch joke");
      }

      setJoke(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>Random Joke</h1>

      <p>Click the button to fetch a fresh one.</p>

      <button onClick={fetchJoke} disabled={loading}>
        {loading ? "Fetching..." : error ? "Try again" : "Fetch joke"}
      </button>

      {error && <p>Could not fetch a joke. Try again.</p>}

      {joke && (
        <div>
          {joke.joke && <p>{joke.joke}</p>}
          {joke.setup && <p>{joke.setup}</p>}
          {joke.punchline && <p>{joke.punchline}</p>}
        </div>
      )}
    </div>
  );
}

export default App;
