# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

# Architecture Overview

• Time-Travel State Management: Instead of storing just a single board, the component maintains an array of board snapshots (history). Clicking any past move updates stepNumber, dynamically rendering that historical board state and slicing the history if a new move is made from a past point.
• Directional Win Detection: Rather than scanning the entire 12×12 board after every turn, calculateWinner checks only the 4 axes (horizontal, vertical, and both diagonals) radiating outward from the last placed coordinate (row, col).

# FiveLine 12×12

A two-player 12×12 line-matching strategy board game built with React, featuring time-travel move history, directional win detection, and a responsive split-panel interface.

> **Live Demo:** [Add your deployed Vercel/Netlify link here]

---

## Overview

**FiveLine 12×12** is an interactive browser-based adaptation of Gomoku (Five-in-a-Row). Two players—**Player One (Red)** and **Player Two (Green)**—take turns placing markers on a 12×12 circular grid. The first player to align **five consecutive circles** horizontally, vertically, or diagonally wins the match.

---

## Features

- **12×12 Interactive Grid:** Clean, accessible circular grid with hover states and locked cells once occupied or after a game concludes.
- **Turn-Based Gameplay:** Automatic turn alternation between Player One (Red) and Player Two (Green) with real-time status indicators.
- **Directional Win & Draw Detection:** Automatically detects 5-in-a-row victories across all four axes (horizontal, vertical, and both diagonals), highlights the winning sequence, and locks the board.
- **Time-Travel Move History:** Every move is recorded as an immutable board snapshot. Players can click any historical move to inspect past board states or branch a new timeline from a previous turn.
- **Reversible History Sorting:** Toggle the move log between chronological (`Oldest First`) and reverse-chronological (`Newest First`) order.
- **Responsive Layout:** Adapts smoothly from a side-by-side desktop view to a stacked mobile layout.

---

## Architecture & Engineering Highlights

- **Immutable Snapshot State (`history`):** Instead of mutating a single 2D array, the game stores an array of `{ board, lastMove }` snapshots indexed by `stepNumber`. Jumping to any past step derives the active board state deterministically without side effects.
- **Localized O(1) Win Checking:** Rather than scanning all 144 cells after every turn, `calculateWinner` inspects only the 4 directional vectors radiating outward (up to 4 steps in each direction) from the most recently placed coordinate `(row, col)`.

---

## Project Structure

```text
fiveline-12x12/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── Game/
│   │       └── index.js      # Core board, win logic, and history panel
│   ├── App.js                # Root layout wrapper
│   ├── index.js              # React DOM entry point
│   └── style.css             # Responsive CSS Grid and UI styling
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation & Local Development

1. **Clone the repository:**

   ```bash
   git clone https://github.com
   cd fiveline-12x12
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to play.

---

## Tech Stack

- **Frontend:** React (Hooks: `useState`), JSX
- **Styling:** CSS3 (CSS Grid, Flexbox, responsive media queries)
- **Tooling:** Create React App

---

## License

This project is open source and available under the [MIT License](LICENSE).

# FiveLine 12×12

![React](https://shields.io)
![JavaScript](https://shields.io)
![CSS3](https://shields.io)
![HTML5](https://shields.io)

A two-player 12×12 line-matching strategy board game built with React, featuring time-travel move history, directional win detection, and a responsive split-panel interface.

> **Live Demo:** [https://kiranyadav1707.github.io/fiveline-12x12]
> OR

                [https://fiveline-12x12-beige.vercel.app/]
