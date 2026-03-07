let quotes = [];
const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const newQuoteBtn = document.getElementById('newQuoteBtn');
const moodBtns = document.querySelectorAll('.mood-btn');
const moodEmojis = {amazing:'🤩',happy:'😊',neutral:'😐',sad:'😢',stressed:'😤'};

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
newQuoteBtn.addEventListener('click', showQuote);
moodBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    moodBtns.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  });
});
loadQuotes();
function saveMood(mood) {
  const history = JSON.parse(localStorage.getItem('moodHistory')||'[]');
  const today = new Date().toISOString().split('T')[0];
  const idx = history.findIndex(e=>e.date===today);
  if(idx!==-1) history[idx].mood=mood;
  else history.push({date:today,mood});
  localStorage.setItem('moodHistory',JSON.stringify(history.slice(-30)));
}
function getTodayMood() {
  const h = JSON.parse(localStorage.getItem('moodHistory')||'[]');
  const today = new Date().toISOString().split('T')[0];
  return h.find(e=>e.date===today);
}
const todayMood = document.getElementById('todayMood');
function updateTodayDisplay(mood) {
  if(todayMood) todayMood.textContent = 'Today: ' + moodEmojis[mood] + ' ' + mood;
}
const historyGrid = document.getElementById('historyGrid');
function renderHistory() {
  const h = JSON.parse(localStorage.getItem('moodHistory')||'[]');
  if(!h.length){historyGrid.innerHTML='<p>No entries yet.</p>';return;}
  historyGrid.innerHTML = h.slice().reverse().map(e=>{
    const d = new Date(e.date).toLocaleDateString('en-US',{month:'short',day:'numeric'});
    return '<div class="history-item"><div class="history-date">'+d+'</div><div class="history-emoji">'+(moodEmojis[e.mood]||'?')+'</div></div>';
  }).join('');
}
renderHistory();
document.getElementById('clearHistoryBtn').addEventListener('click',()=>{
  if(confirm('Clear all history?')){localStorage.removeItem('moodHistory');renderHistory();}
});
const dmBtn = document.getElementById('darkModeToggle');
function toggleDark() {
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur==='dark'?'light':'dark';
  if(next==='dark') document.documentElement.setAttribute('data-theme','dark');
  else document.documentElement.removeAttribute('data-theme');
  localStorage.setItem('theme',next);
  dmBtn.textContent = next==='dark'?'☀️':'🌙';
}
dmBtn.addEventListener('click', toggleDark);
if(localStorage.getItem('theme')==='dark'){
  document.documentElement.setAttribute('data-theme','dark');
  dmBtn.textContent='☀️';
}
