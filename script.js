const quotes = [
  { content: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { content: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { content: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
];

function getLocalQuote() {
  const q = quotes[Math.floor(Math.random() * quotes.length)];
  quoteText.textContent = `"${q.content}"`;
  authorText.textContent = `- ${q.author}`;
}

newQuoteBtn.addEventListener("click", getLocalQuote);
getLocalQuote();
