"use client";

import { useState } from "react";

const quotes = [
  {
    text: "The best way to get started is to quit talking and begin doing.",
    author: "Walt Disney",
  },
  {
    text: "Don’t let yesterday take up too much of today.",
    author: "Will Rogers",
  },
  {
    text: "It’s not whether you get knocked down, it’s whether you get up.",
    author: "Vince Lombardi",
  },
  {
    text: "If you are working on something exciting, it will keep you motivated.",
    author: "Steve Jobs",
  },
  {
    text: "Opportunities don't happen, you create them.",
    author: "Chris Grosser",
  },
];

export default function QuoteApp() {
  const [quote, setQuote] = useState(quotes[0]);

  const getRandomQuote = () => {
    let randomIndex = Math.floor(Math.random() * quotes.length);

    // make sure it’s not the same quote twice in a row
    while (quotes[randomIndex].text === quote.text) {
      randomIndex = Math.floor(Math.random() * quotes.length);
    }

    setQuote(quotes[randomIndex]);
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white p-6">
      <div className="bg-white text-gray-800 rounded-xl shadow-2xl p-8 max-w-2xl text-center transform transition-all hover:scale-105">
        <p className="text-2xl italic mb-4">“{quote.text}”</p>
        <h2 className="text-lg font-semibold mb-6">— {quote.author}</h2>

        <div className="flex gap-4 justify-center">
          <button
            onClick={getRandomQuote}
            className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-800 transition"
          >
            New Quote
          </button>
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
              `"${quote.text}" — ${quote.author}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-700 transition"
          >
            Tweet
          </a>
        </div>
      </div>
    </main>
  );
}
