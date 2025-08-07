const quotes = [
  { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { text: "Success is not in what you have, but who you are.", author: "Bo Bennett" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
  { text: "Change your thoughts and you change your world.", author: "Norman Vincent Peale" },
  { text: "You miss 100% of the shots you don’t take.", author: "Wayne Gretzky" }
];

let currentQuote = null;

const quoteText = document.getElementById("quote");
const quoteAuthor = document.getElementById("author");
const newQuoteBtn = document.getElementById("newQuoteBtn");
const saveQuoteBtn = document.getElementById("saveQuoteBtn");
const toggleFavoritesBtn = document.getElementById("toggleFavoritesBtn");
const favoritesSection = document.getElementById("favorites");
const favoritesList = document.getElementById("favoritesList");
const clearFavoritesBtn = document.getElementById("clearFavoritesBtn");

function getRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

function displayQuote(quote) {
  currentQuote = quote;
  quoteText.textContent = `"${quote.text}"`;
  quoteAuthor.textContent = `- ${quote.author}`;
  updateSaveButton();
}

function updateSaveButton() {
  const favorites = getFavorites();
  const isSaved = favorites.some(q => q.text === currentQuote.text);
  saveQuoteBtn.textContent = isSaved ? "Unsave Quote ❤️" : "Save Quote 🤍";
  saveQuoteBtn.classList.toggle("saved", isSaved);
}

function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites")) || [];
}

function saveFavorite(quote) {
  let favorites = getFavorites();
  const exists = favorites.some(q => q.text === quote.text);
  if (!exists) {
    favorites.push(quote);
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }
}

function removeFavorite(quote) {
  let favorites = getFavorites();
  favorites = favorites.filter(q => q.text !== quote.text);
  localStorage.setItem("favorites", JSON.stringify(favorites));
}

function clearFavorites() {
  localStorage.removeItem("favorites");
  renderFavorites();
}

function renderFavorites() {
  const favorites = getFavorites();
  favoritesList.innerHTML = "";

  if (favorites.length === 0) {
    favoritesList.innerHTML = "<li>No favorite quotes yet.</li>";
    return;
  }

  favorites.forEach((quote, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      "${quote.text}"<br><small>- ${quote.author}</small>
      <button class="removeBtn" data-index="${index}">Remove</button>
    `;
    favoritesList.appendChild(li);
  });

  document.querySelectorAll(".removeBtn").forEach(button => {
    button.addEventListener("click", (e) => {
      const index = parseInt(e.target.getAttribute("data-index"));
      let favorites = getFavorites();
      favorites.splice(index, 1);
      localStorage.setItem("favorites", JSON.stringify(favorites));
      renderFavorites();
      updateSaveButton();
    });
  });
}

newQuoteBtn.addEventListener("click", () => {
  const newQuote = getRandomQuote();
  displayQuote(newQuote);
});

saveQuoteBtn.addEventListener("click", () => {
  const favorites = getFavorites();
  const isSaved = favorites.some(q => q.text === currentQuote.text);

  if (isSaved) {
    removeFavorite(currentQuote);
  } else {
    saveFavorite(currentQuote);
  }

  updateSaveButton();
  renderFavorites();
});

toggleFavoritesBtn.addEventListener("click", () => {
  favoritesSection.classList.toggle("visible");
});

clearFavoritesBtn.addEventListener("click", () => {
  clearFavorites();
  updateSaveButton();
});

window.addEventListener("load", () => {
  const initialQuote = getRandomQuote();
  displayQuote(initialQuote);
  renderFavorites();
});
