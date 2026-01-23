let quotes = [];
const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
async function loadQuotes() {
  const res = await fetch('./data/quotes.json');
  const data = await res.json();
  quotes = data.quotes;
  showQuote();
}
function showQuote() {
  const q = quotes[Math.floor(Math.random() * quotes.length)];
  quoteText.textContent = q.text;
  quoteAuthor.textContent = '— ' + q.author;
}
loadQuotes();
document.getElementById('newQuoteBtn').addEventListener('click', showQuote);
