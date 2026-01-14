let quotes = [];
async function loadQuotes() {
  const res = await fetch('./data/quotes.json');
  const data = await res.json();
  quotes = data.quotes;
}
loadQuotes();
