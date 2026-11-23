// const Game = () => {
//   return (
//     <div>Write your solution here</div>
//   )
// };

// export default Game;
import React, { useState } from "react";

const BOARD_SIZE = 12;
const WIN_COUNT = 5;

const createEmptyBoard = () =>
    Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(null));

const calculateWinner = (board, lastMove) => {
    if (!lastMove) return null;
    const { row, col, player } = lastMove;

    const directions = [
        [0, 1],  // Horizontal
        [1, 0],  // Vertical
        [1, 1],  // Diagonal (top-left to bottom-right)
        [1, -1], // Anti-diagonal (top-right to bottom-left)
    ];

    for (const [dr, dc] of directions) {
        const winningCells = [[row, col]];

        // Check forward direction
        for (let i = 1; i < WIN_COUNT; i++) {
            const r = row + dr * i;
            const c = col + dc * i;
            if (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && board[r][c] === player) {
                winningCells.push([r, c]);
            } else {
                break;
            }
        }

        // Check backward direction
        for (let i = 1; i < WIN_COUNT; i++) {
            const r = row - dr * i;
            const c = col - dc * i;
            if (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && board[r][c] === player) {
                winningCells.push([r, c]);
            } else {
                break;
            }
        }

        if (winningCells.length >= WIN_COUNT) {
            return { winner: player, line: winningCells };
        }
    }

    return null;
};

const Game = () => {
    const [showRules, setShowRules] = useState(true);
    const [history, setHistory] = useState([
        { board: createEmptyBoard(), lastMove: null },
    ]);
    const [stepNumber, setStepNumber] = useState(0);
    const [isAscending, setIsAscending] = useState(true);

    const currentSnapshot = history[stepNumber];
    const currentBoard = currentSnapshot.board;
    const isRedNext = stepNumber % 2 === 0;
    const winData = calculateWinner(currentBoard, currentSnapshot.lastMove);
    const isDraw = !winData && stepNumber === BOARD_SIZE * BOARD_SIZE;

    const handleCellClick = (row, col) => {
        // Prevent moves if cell is occupied or game is won
        if (winData || currentBoard[row][col]) return;

        const nextHistory = history.slice(0, stepNumber + 1);
        const updatedBoard = currentBoard.map((r) => [...r]);
        const currentPlayer = isRedNext ? "Red" : "Green";

        updatedBoard[row][col] = currentPlayer;

        setHistory([
            ...nextHistory,
            {
                board: updatedBoard,
                lastMove: { row, col, player: currentPlayer },
            },
        ]);
        setStepNumber(nextHistory.length);
    };

    const jumpTo = (step) => {
        setStepNumber(step);
    };

    const handleReset = () => {
        setHistory([{ board: createEmptyBoard(), lastMove: null }]);
        setStepNumber(0);
    };

    const isWinningCell = (r, c) => {
        if (!winData) return false;
        return winData.line.some(([wr, wc]) => wr === r && wc === c);
    };

    // Prepare move history list
    const moves = history.map((step, moveIndex) => {
        const desc =
            moveIndex === 0
                ? "Go to game start"
                : `Move #${moveIndex}: ${step.lastMove.player} (${step.lastMove.row + 1}, ${step.lastMove.col + 1})`;

        return (
            <li key={moveIndex} className="history-item">
                <button
                    className={`history-btn ${moveIndex === stepNumber ? "active" : ""}`}
                    onClick={() => jumpTo(moveIndex)}
                >
                    {desc}
                </button>
            </li>
        );
    });

    const displayedMoves = isAscending ? moves : [...moves].reverse();

    let statusText;
    if (winData) {
        statusText = `Winner: Player ${winData.winner === "Red" ? "One (Red)" : "Two (Green)"}!`;
    } else if (isDraw) {
        statusText = "Game ended in a Draw!";
    } else {
        statusText = `Next Turn: ${isRedNext ? "Player One (Red)" : "Player Two (Green)"}`;
    }

    return (
        <div className="game-container">
            {/* Left Section: 12x12 Game Board */}
            <div className="board-section">
                <div
                    className={`board-grid ${winData ? "game-over" : ""}`}
                    role="grid"
                    aria-label="12 by 12 Line Game Board"
                >
                    {currentBoard.map((rowArr, rIdx) =>
                        rowArr.map((cellValue, cIdx) => {
                            const cellClass = [
                                "cell-circle",
                                cellValue ? cellValue.toLowerCase() : "empty",
                                isWinningCell(rIdx, cIdx) ? "winning-cell" : "",
                            ]
                                .filter(Boolean)
                                .join(" ");

                            return (
                                <button
                                    key={`${rIdx}-${cIdx}`}
                                    type="button"
                                    className={cellClass}
                                    onClick={() => handleCellClick(rIdx, cIdx)}
                                    disabled={Boolean(winData || cellValue)}
                                    aria-label={`Row ${rIdx + 1}, Column ${cIdx + 1}${cellValue ? `, occupied by ${cellValue}` : ""
                                        }`}
                                />
                            );
                        })
                    )}
                </div>
            </div>

            {/* Right Section: Information Panel */}
            <div className="info-panel">
                <h2 className="panel-title">Line Board Game</h2>

                <div className={`status-banner ${winData ? "winner-banner" : ""}`}>
                    <span
                        className={`status-indicator ${winData
                            ? winData.winner.toLowerCase()
                            : isRedNext
                                ? "red"
                                : "green"
                            }`}
                    />
                    <span>{statusText}</span>
                </div>

                <div className="controls-row">
                    <button
                        type="button"
                        className="control-btn"
                        onClick={() => setIsAscending(!isAscending)}
                    >
                        Sort: {isAscending ? "Oldest First ↑" : "Newest First ↓"}
                    </button>
                    <button
                        type="button"
                        className="control-btn reset-btn"
                        onClick={handleReset}
                    >
                        Reset Game
                    </button>
                </div>

                {/* Collapsible How to Play & Rules Section */}
                <div className="rules-container">
                    <button
                        type="button"
                        className="rules-toggle-btn"
                        onClick={() => setShowRules(!showRules)}
                    >
                        <span>📖 How to Play & Rules</span>
                        <span>{showRules ? "−" : "+"}</span>
                    </button>

                    {showRules && (
                        <ol className="rules-list">
                            <li>
                                <strong>Take Turns:</strong> Player 1 (Red) goes first, followed by Player 2 (Green).
                            </li>
                            <li>
                                <strong>Place Markers:</strong> Click any empty circle on the 12×12 grid to claim it. Placed markers cannot be moved.
                            </li>
                            <li>
                                <strong>Win Condition:</strong> Align <strong>5 consecutive circles</strong> horizontally, vertically, or diagonally to win.
                            </li>
                            <li>
                                <strong>Time-Travel:</strong> Click any move in the history log below to inspect past board states.
                            </li>
                        </ol>
                    )}
                </div>


                <div className="history-section">
                    <h3>Move History ({history.length - 1})</h3>
                    <ul className="history-list">{displayedMoves}</ul>
                </div>
            </div>
        </div>
    );
};

export default Game;