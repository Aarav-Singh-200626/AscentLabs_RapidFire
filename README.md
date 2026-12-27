# Rapid Fire

Test your chess knowledge, one question at a time.

Rapid Fire is a timed chess quiz developed as part of my internship at Ascent Labs. Each game gives you 10 multiple-choice questions on chess history, famous players and the rules of the game, and you have 3 minutes to answer as many as you can.

Live site: https://aarav-singh-200626.github.io/AscentLabs_RapidFire/

## Screenshots

![Rapid Fire on a laptop, mid-quiz](screenshot.png)
<p align="center">
  <img src="screenshot2.png" alt="Rapid Fire on a phone, start screen with Top Scores" width="300">
</p>

## Features

- 10 multiple-choice questions per game, shown one at a time
- 20 questions in total (chess history and personalities, plus chess rules), mixed together each game
- Questions are shuffled every time you start or play again
- A 3-minute countdown timer for the whole quiz; the quiz ends when time runs out
- Instant feedback: the right answer turns green, a wrong pick turns red and the correct answer is shown
- Score tracked throughout the quiz, with a results screen at the end
- Play Again resets everything, including the timer
- Top 5 scores saved in the browser (localStorage), shown on the start screen after your first game
- Responsive layout for laptops and phones

## How to run

Option 1: use the live site

Open the link above in any modern browser, on a laptop or phone.

Option 2: run it locally

1. Clone or download this repository:

   `git clone https://github.com/Aarav-Singh-200626/AscentLabs_RapidFire.git`

2. Open `index.html` in any modern browser.

No installation or build step is required.

## Code structure

| File | Purpose |
|---|---|
| `index.html` | Page structure: start, quiz and results screens |
| `styles.css` | Layout, styling and responsive design |
| `scripts.js` | Questions (as an array of objects), quiz logic, timer, shuffle and saved scores |
| `chessji-logo.png` | Application logo |
| `screenshot.png`, `screenshot 2.png` | Screenshots used in this README |

## Built with

HTML, CSS and JavaScript.

---

Developed as part of my internship at Ascent Labs.
