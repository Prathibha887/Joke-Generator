import { useEffect, useState } from "react";
import "./Jokes.css";

const Jokes = () => {
  const [joke, setJoke] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchJoke = async () => {
    try {
      setLoading(true);
      let response = await fetch(
        "https://sv443.net/jokeapi/v2/joke/programming?type=single"
      );
      let data = await response.json();
      setJoke(data.joke);
    } catch (error) {
      console.error(error);
      setJoke("Failed to load a joke 😅");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="container">
      <div>
        <h2>Have Fun</h2>
        {loading ? (
          <p className="joke">Loading...</p>
        ) : (
          joke && <p className="joke">{joke}</p>
        )}
        <button onClick={fetchJoke}>Generate Joke</button>
      </div>
    </div>
  );
};

export default Jokes;
