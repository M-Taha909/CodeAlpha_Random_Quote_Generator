# CodeAlpha_RandomQuoteGenerator

Random Quote Generator developed as Task 2 for the CodeAlpha Application Development Internship.

## Overview
This project is a clean, minimal quote generator designed to provide daily inspiration, critical perspectives, and philosophical insights. The application contains an extensive library of 72 selected quotes from notable historical figures, computer scientists, philosophers, and leaders. It features randomized quote generation without immediate repeats, topic filtering, favorite quote bookmarking, and one-click clipboard copying.

The interface is built with a responsive mobile-first architecture and includes Progressive Web App (PWA) support for offline usage and home screen installation on smartphones.

## Features
- Library of 72 curated quotes categorized across six domains:
  - Technology (Steve Jobs, Edsger Dijkstra, Martin Fowler, Linus Torvalds, Donald Knuth, Bill Gates, Grady Booch, Harold Abelson, Kent Beck, Steve Maguire, Edward Berard)
  - Science (Albert Einstein, Marie Curie, Isaac Newton, Carl Sagan, Neil deGrasse Tyson, Stephen Hawking, Louis Pasteur, Wernher von Braun, Edwin Hubble)
  - Philosophy (Aristotle, Socrates, Marcus Aurelius, Epictetus, Friedrich Nietzsche, René Descartes, Plato, Buddha, Heraclitus, John Stuart Mill)
  - Perseverance (Winston Churchill, Confucius, Nelson Mandela, Benjamin Franklin, Thomas Edison, Julie Andrews, James Watkins, Mary Anne Radmacher, Benjamin Disraeli)
  - Leadership (Peter Drucker, Ronald Reagan, Jack Welch, Eleanor Roosevelt, Martin Luther King Jr., John Maxwell, Warren Bennis, John F. Kennedy, Michael Jordan)
  - Wisdom (Lao Tzu, Francis Bacon, Theodore Roosevelt, William Shakespeare, Thomas Jefferson, Jim Rohn, Walt Whitman)
- Duplicate prevention algorithm ensuring the same quote is not displayed twice in succession.
- Topic filter dropdown to view quotes from specific subjects.
- Favorites drawer allowing users to bookmark quotes and manage saved entries locally.
- One-click clipboard copy feature with transient toast confirmation.
- Minimalist, distraction-free visual design focused on typography and clarity.
- PWA support with service worker caching for offline performance.

## Project Structure
```text
CodeAlpha_RandomQuoteGenerator/
├── .github/workflows/
│   └── build-apk.yml     # Automated offline APK build workflow
├── index.html            # Main card layout, filters, and saved drawer modal
├── style.css             # Minimal styling, card elevation, and responsive rules
├── script.js             # Quote collection, randomization, and local storage state
├── manifest.json         # PWA configuration for mobile installation
├── sw.js                 # Service worker for offline asset caching
├── icon-192.png          # 192x192 app icon
├── icon-512.png          # 512x512 app icon
├── screenshot-mobile.png # Mobile viewport preview
├── screenshot-desktop.png# Desktop viewport preview
└── README.md             # Project documentation
```

## Technologies Used
- HTML5
- CSS3
- JavaScript (Vanilla ES6)
- Browser Clipboard API
- Browser LocalStorage API
- Service Worker & Web App Manifest

## Getting Started

### Running Locally (Web)
1. Clone or download this repository:
   ```bash
   git clone https://github.com/your-username/CodeAlpha_RandomQuoteGenerator.git
   ```
2. Navigate into the project folder:
   ```bash
   cd CodeAlpha_RandomQuoteGenerator
   ```
3. Open `index.html` directly in any web browser. No package managers, runtime installations, or build tools are needed.

### Running on Mobile (PWA)
1. Deploy the repository to GitHub Pages (Repository Settings > Pages > Source: main branch).
2. Open the generated link on your mobile phone.
3. Select "Add to Home Screen" from your mobile browser's options menu.
4. The application will function as a standalone mobile app that launches in full-screen mode.
