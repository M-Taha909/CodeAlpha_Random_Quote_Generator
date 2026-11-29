const quotesLibrary = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "Technology" },
    { text: "Simplicity is prerequisite for reliability.", author: "Edsger W. Dijkstra", category: "Technology" },
    { text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.", author: "Martin Fowler", category: "Technology" },
    { text: "First, solve the problem. Then, write the code.", author: "John Johnson", category: "Technology" },
    { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds", category: "Technology" },
    { text: "Make it work, make it right, make it fast.", author: "Kent Beck", category: "Technology" },
    { text: "Programs must be written for people to read, and only incidentally for machines to execute.", author: "Harold Abelson", category: "Technology" },
    { text: "Premature optimization is the root of all evil in programming.", author: "Donald Knuth", category: "Technology" },
    { text: "Software is a great combination between artistry and engineering.", author: "Bill Gates", category: "Technology" },
    { text: "The function of good software is to make the complex appear simple.", author: "Grady Booch", category: "Technology" },
    { text: "Fix the cause, not the symptom.", author: "Steve Maguire", category: "Technology" },
    { text: "Walking on water and developing software from a specification are easy if both are frozen.", author: "Edward V. Berard", category: "Technology" },

    { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein", category: "Science" },
    { text: "Equipped with his five senses, man explores the universe around him and calls the adventure Science.", author: "Edwin Powell Hubble", category: "Science" },
    { text: "Somewhere, something incredible is waiting to be known.", author: "Carl Sagan", category: "Science" },
    { text: "Science is not only a disciple of reason but also one of romance and passion.", author: "Stephen Hawking", category: "Science" },
    { text: "Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.", author: "Marie Curie", category: "Science" },
    { text: "If I have seen further, it is by standing on the shoulders of giants.", author: "Isaac Newton", category: "Science" },
    { text: "The good thing about science is that it's true whether or not you believe in it.", author: "Neil deGrasse Tyson", category: "Science" },
    { text: "Research is what I'm doing when I don't know what I'm doing.", author: "Wernher von Braun", category: "Science" },
    { text: "Science knows no country, because knowledge belongs to humanity, and is the torch which illuminates the world.", author: "Louis Pasteur", category: "Science" },
    { text: "The important thing is to not stop questioning. Curiosity has its own reason for existence.", author: "Albert Einstein", category: "Science" },
    { text: "What we know is a drop, what we don't know is an ocean.", author: "Isaac Newton", category: "Science" },
    { text: "Look deep into nature, and then you will understand everything better.", author: "Albert Einstein", category: "Science" },

    { text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", author: "Aristotle", category: "Philosophy" },
    { text: "An unexamined life is not worth living.", author: "Socrates", category: "Philosophy" },
    { text: "Happiness depends upon ourselves.", author: "Aristotle", category: "Philosophy" },
    { text: "He who has a why to live can bear almost any how.", author: "Friedrich Nietzsche", category: "Philosophy" },
    { text: "Waste no more time arguing what a good man should be. Be one.", author: "Marcus Aurelius", category: "Philosophy" },
    { text: "The mind is everything. What you think you become.", author: "Buddha", category: "Philosophy" },
    { text: "You have power over your mind, not outside events. Realize this, and you will find strength.", author: "Marcus Aurelius", category: "Philosophy" },
    { text: "Man is not affected by events, but by the view he takes of them.", author: "Epictetus", category: "Philosophy" },
    { text: "I think, therefore I am.", author: "René Descartes", category: "Philosophy" },
    { text: "Liberty consists in doing what one desires.", author: "John Stuart Mill", category: "Philosophy" },
    { text: "The greatest wealth is to live content with little.", author: "Plato", category: "Philosophy" },
    { text: "No man ever steps in the same river twice, for it's not the same river and he's not the same man.", author: "Heraclitus", category: "Philosophy" },

    { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius", category: "Perseverance" },
    { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill", category: "Perseverance" },
    { text: "Our greatest glory is not in never falling, but in rising every time we fall.", author: "Oliver Goldsmith", category: "Perseverance" },
    { text: "Energy and persistence conquer all things.", author: "Benjamin Franklin", category: "Perseverance" },
    { text: "It always seems impossible until it is done.", author: "Nelson Mandela", category: "Perseverance" },
    { text: "Fall seven times and stand up eight.", author: "Japanese Proverb", category: "Perseverance" },
    { text: "A river cuts through rock not because of its power, but because of its persistence.", author: "James N. Watkins", category: "Perseverance" },
    { text: "Continuous effort, not strength or intelligence, is the key to unlocking our potential.", author: "Winston Churchill", category: "Perseverance" },
    { text: "Courage does not always roar. Sometimes courage is the quiet voice at the end of the day saying, 'I will try again tomorrow.'", author: "Mary Anne Radmacher", category: "Perseverance" },
    { text: "Many of life's failures are people who did not realize how close they were to success when they gave up.", author: "Thomas A. Edison", category: "Perseverance" },
    { text: "Through perseverance many people win success out of what seemed destined to be certain failure.", author: "Benjamin Disraeli", category: "Perseverance" },
    { text: "Perseverance is failing 19 times and succeeding the 20th.", author: "Julie Andrews", category: "Perseverance" },

    { text: "Leadership is the capacity to translate vision into reality.", author: "Warren Bennis", category: "Leadership" },
    { text: "A leader is one who knows the way, goes the way, and shows the way.", author: "John C. Maxwell", category: "Leadership" },
    { text: "The greatest leader is not necessarily the one who does the greatest things. He is the one that gets the people to do the greatest things.", author: "Ronald Reagan", category: "Leadership" },
    { text: "Before you are a leader, success is all about growing yourself. When you become a leader, success is all about growing others.", author: "Jack Welch", category: "Leadership" },
    { text: "Earn your leadership every day.", author: "Michael Jordan", category: "Leadership" },
    { text: "Management is doing things right; leadership is doing the right things.", author: "Peter Drucker", category: "Leadership" },
    { text: "To handle yourself, use your head; to handle others, use your heart.", author: "Eleanor Roosevelt", category: "Leadership" },
    { text: "A genuine leader is not a searcher for consensus but a molder of consensus.", author: "Martin Luther King Jr.", category: "Leadership" },
    { text: "Great leaders do not set out to be a leader; they set out to make a difference.", author: "Jeremy Bravo", category: "Leadership" },
    { text: "If your actions inspire others to dream more, learn more, do more and become more, you are a leader.", author: "John Quincy Adams", category: "Leadership" },
    { text: "Leadership and learning are indispensable to each other.", author: "John F. Kennedy", category: "Leadership" },
    { text: "Effective leadership is not about making speeches or being liked; leadership is defined by results not attributes.", author: "Peter Drucker", category: "Leadership" },

    { text: "Knowledge is power.", author: "Francis Bacon", category: "Wisdom" },
    { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Proverb", category: "Wisdom" },
    { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt", category: "Wisdom" },
    { text: "Knowing yourself is the beginning of all wisdom.", author: "Aristotle", category: "Wisdom" },
    { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey", category: "Wisdom" },
    { text: "The only true wisdom is in knowing you know nothing.", author: "Socrates", category: "Wisdom" },
    { text: "Wisdom begins in wonder.", author: "Socrates", category: "Wisdom" },
    { text: "The fool doth think he is wise, but the wise man knows himself to be a fool.", author: "William Shakespeare", category: "Wisdom" },
    { text: "Honesty is the first chapter in the book of wisdom.", author: "Thomas Jefferson", category: "Wisdom" },
    { text: "The journey of a thousand miles begins with one step.", author: "Lao Tzu", category: "Wisdom" },
    { text: "Discipline is the bridge between goals and accomplishment.", author: "Jim Rohn", category: "Wisdom" },
    { text: "Be curious, not judgmental.", author: "Walt Whitman", category: "Wisdom" }
];

let activeCategory = "all";
let currentQuote = null;
let favoriteQuotes = [];

const STORAGE_FAVS = "codealpha_fav_quotes";

const quoteCategory = document.getElementById("quote-category");
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const favoriteToggleBtn = document.getElementById("favorite-toggle-btn");
const newQuoteBtn = document.getElementById("new-quote-btn");
const copyBtn = document.getElementById("copy-btn");
const categorySelect = document.getElementById("category-select");
const toastMessage = document.getElementById("toast-message");
const viewFavoritesBtn = document.getElementById("view-favorites-btn");
const favCount = document.getElementById("fav-count");
const favoritesModal = document.getElementById("favorites-modal");
const closeModalBtn = document.getElementById("close-modal-btn");
const favoritesList = document.getElementById("favorites-list");

function loadFavorites() {
    const saved = localStorage.getItem(STORAGE_FAVS);
    if (saved) {
        try {
            favoriteQuotes = JSON.parse(saved);
        } catch (e) {
            favoriteQuotes = [];
        }
    }
    updateFavoritesBadge();
}

function saveFavorites() {
    localStorage.setItem(STORAGE_FAVS, JSON.stringify(favoriteQuotes));
    updateFavoritesBadge();
}

function updateFavoritesBadge() {
    favCount.textContent = favoriteQuotes.length;
}

function getFilteredPool() {
    if (activeCategory === "all") return quotesLibrary;
    return quotesLibrary.filter(q => q.category === activeCategory);
}

function getNextQuote() {
    const pool = getFilteredPool();
    if (pool.length === 1) return pool[0];

    let picked;
    do {
        picked = pool[Math.floor(Math.random() * pool.length)];
    } while (currentQuote && pool.length > 1 && picked.text === currentQuote.text);

    return picked;
}

function displayQuote() {
    currentQuote = getNextQuote();
    quoteText.textContent = currentQuote.text;
    quoteAuthor.textContent = currentQuote.author;
    quoteCategory.textContent = currentQuote.category;
    updateFavoriteButtonState();
}

function isCurrentQuoteFavorite() {
    if (!currentQuote) return false;
    return favoriteQuotes.some(f => f.text === currentQuote.text);
}

function updateFavoriteButtonState() {
    if (isCurrentQuoteFavorite()) {
        favoriteToggleBtn.classList.add("is-saved");
        favoriteToggleBtn.textContent = "Saved";
    } else {
        favoriteToggleBtn.classList.remove("is-saved");
        favoriteToggleBtn.textContent = "Save";
    }
}

favoriteToggleBtn.addEventListener("click", () => {
    if (!currentQuote) return;
    if (isCurrentQuoteFavorite()) {
        favoriteQuotes = favoriteQuotes.filter(f => f.text !== currentQuote.text);
        showToast("Removed from saved");
    } else {
        favoriteQuotes.push(currentQuote);
        showToast("Saved to favorites");
    }
    saveFavorites();
    updateFavoriteButtonState();
});

copyBtn.addEventListener("click", () => {
    if (!currentQuote) return;
    const textToCopy = `"${currentQuote.text}" — ${currentQuote.author}`;
    navigator.clipboard.writeText(textToCopy).then(() => {
        showToast("Copied to clipboard");
    }).catch(() => {
        const textarea = document.createElement("textarea");
        textarea.value = textToCopy;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        showToast("Copied to clipboard");
    });
});

let toastTimeout = null;
function showToast(msg) {
    if (toastTimeout) clearTimeout(toastTimeout);
    toastMessage.textContent = msg;
    toastMessage.classList.add("visible");
    toastTimeout = setTimeout(() => {
        toastMessage.classList.remove("visible");
    }, 2000);
}

categorySelect.addEventListener("change", (e) => {
    activeCategory = e.target.value;
    displayQuote();
});

newQuoteBtn.addEventListener("click", displayQuote);

viewFavoritesBtn.addEventListener("click", () => {
    renderFavoritesList();
    favoritesModal.classList.add("active");
});

closeModalBtn.addEventListener("click", () => {
    favoritesModal.classList.remove("active");
});

favoritesModal.addEventListener("click", (e) => {
    if (e.target === favoritesModal) favoritesModal.classList.remove("active");
});

function renderFavoritesList() {
    favoritesList.innerHTML = "";
    if (favoriteQuotes.length === 0) {
        favoritesList.innerHTML = `<li style="font-size:13px; color:#64748b; padding:12px 0;">No saved quotes yet.</li>`;
        return;
    }

    favoriteQuotes.forEach((fav, index) => {
        const li = document.createElement("li");
        li.className = "fav-item";
        li.innerHTML = `
            <div>
                <p class="fav-text">"${fav.text}"</p>
                <span class="fav-author">${fav.author} (${fav.category})</span>
            </div>
            <button class="remove-fav-btn" data-index="${index}">Delete</button>
        `;
        li.querySelector(".remove-fav-btn").addEventListener("click", () => {
            favoriteQuotes.splice(index, 1);
            saveFavorites();
            renderFavoritesList();
            updateFavoriteButtonState();
        });
        favoritesList.appendChild(li);
    });
}

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
}

loadFavorites();
displayQuote();
