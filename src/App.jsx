import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);
  const [likedQuotes, setLikedQuotes] = useState([]);
  const [isLiked, setIsLiked] = useState(false);
  const [showLiked, setShowLiked] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("likedQuotes")) || [];
    setLikedQuotes(saved);
    fetchQuote();
  }, []);

  const fetchQuote = async () => {

    setLoading(true);

    const res = await fetch("https://dummyjson.com/quotes/random");
    const data = await res.json();

    setQuote(data.quote);
    setAuthor(data.author);
    setIsLiked(false);

    setLoading(false);
  };

  const toggleLike = () => {

    const fullQuote = `${quote} — ${author}`;

    let updated;

    if (isLiked) {
      updated = likedQuotes.filter(q => q !== fullQuote);
      setIsLiked(false);
    } else {
      updated = [...likedQuotes, fullQuote];
      setIsLiked(true);
    }

    setLikedQuotes(updated);
    localStorage.setItem("likedQuotes", JSON.stringify(updated));
  };

  const removeQuote = (q) => {

    const updated = likedQuotes.filter(item => item !== q);

    setLikedQuotes(updated);
    localStorage.setItem("likedQuotes", JSON.stringify(updated));
  };

  return (
    <div className="container">

      <h1>Daily Motivation Dashboard</h1>

      {loading ? (
        <p>Loading quote...</p>
      ) : (
        <>
          <p key={quote} className="quote">"{quote}"</p>
          <p className="author">— {author}</p>

          <div className="buttons">

            <button
              className="new-btn"
              onClick={fetchQuote}
              disabled={loading}
            >
              New Quote
            </button>

            <button
              className="like-btn"
              onClick={toggleLike}
            >
              {isLiked ? "🤍 Unlike" : "❤️ Like"}
            </button>

            <button
              className="show-btn"
              onClick={() => setShowLiked(!showLiked)}
            >
              {showLiked ? "Hide Liked" : "Show Liked"}
            </button>

          </div>
        </>
      )}

      <h3>Liked Quotes: {likedQuotes.length}</h3>

      {showLiked && (
        <div className="liked-list">

          {likedQuotes.length === 0 ? (
            <p>No liked quotes yet</p>
          ) : (
            likedQuotes.map((q, index) => (
              <div key={index} className="liked-item">
                {q}

                <button
                  className="remove-btn"
                  onClick={() => removeQuote(q)}
                >
                  Remove
                </button>

              </div>
            ))
          )}

        </div>
      )}

    </div>
  );
}

export default App;