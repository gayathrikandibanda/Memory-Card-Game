# Memory Card Game

## Overview
The Memory Card Game is a fun and interactive game where players flip cards to find matching pairs. The objective is to match all pairs with the fewest moves possible. This project showcases vanilla JavaScript skills, DOM manipulation, and event handling.

## Game Features
- **Card Matching**: Flip two cards at a time to find matching pairs.
- **Move Tracking**: Keep track of the number of moves made.
- **Match Tracking**: Count the number of matched pairs.
- **Restart Functionality**: Restart the game at any time.
- **Responsive Design**: The game is designed to be played on various screen sizes.

## File Structure
```
memory-card-game
├── src
│   ├── index.html      # HTML structure for the game
│   ├── style.css       # CSS styles for the game
│   └── app.js          # JavaScript logic for the game
├── package.json        # npm configuration file
└── README.md           # Documentation for the project
```

## How to Play
1. Open the `index.html` file in a web browser.
2. Click on any two cards to flip them over.
3. If the cards match, they will remain face up. If they do not match, they will flip back after a short delay.
4. Keep track of your moves and try to match all pairs with the fewest moves possible.
5. Use the "Restart" button to start a new game at any time.

## Installation
To run the game locally, follow these steps:
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd memory-card-game
   ```
3. Open the `src/index.html` file in your web browser.

## Optional Enhancements
- Add a timer to track how long it takes to complete the game.
- Implement difficulty levels with varying numbers of cards.
- Use images instead of emojis for a more visually appealing game.
- Store the best score using `localStorage`.

## Acknowledgments
This project is a great way to practice JavaScript and understand game logic, DOM manipulation, and event handling. Enjoy playing the Memory Card Game!