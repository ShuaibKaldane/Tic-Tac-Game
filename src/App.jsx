import { useState } from 'react'
import './App.css'

function App() {
  // Initialize 3x3 board with empty cells
  const [board, setBoard] = useState(Array(9).fill(null))
  const [isXNext, setIsXNext] = useState(true)
  const [gameStatus, setGameStatus] = useState('playing') // 'playing', 'won', 'tie'
  const [winner, setWinner] = useState(null)

  // Win condition patterns
  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Horizontal
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Vertical
    [0, 4, 8], [2, 4, 6] // Diagonal
  ]

  // Check for winner
  const checkWinner = (squares) => {
    for (let pattern of winPatterns) {
      const [a, b, c] = pattern
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]
      }
    }
    return null
  }

  // Handle cell click
  const handleClick = (index) => {
    if (board[index] || gameStatus !== 'playing') {
      return // Cell already filled or game over
    }

    const newBoard = [...board]
    newBoard[index] = isXNext ? 'X' : 'O'
    setBoard(newBoard)

    // Check for winner
    const gameWinner = checkWinner(newBoard)
    if (gameWinner) {
      setWinner(gameWinner)
      setGameStatus('won')
    } else if (newBoard.every(cell => cell !== null)) {
      // Check for tie
      setGameStatus('tie')
    } else {
      // Continue game
      setIsXNext(!isXNext)
    }
  }

  // Reset game
  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setIsXNext(true)
    setGameStatus('playing')
    setWinner(null)
  }

  // Get game status message
  const getStatusMessage = () => {
    if (gameStatus === 'won') {
      return `Player ${winner} wins!`
    } else if (gameStatus === 'tie') {
      return "It's a tie!"
    } else {
      return `Next player: ${isXNext ? 'X' : 'O'}`
    }
  }

  // Render individual cell
  const renderCell = (index) => {
    return (
      <button
        className="cell"
        onClick={() => handleClick(index)}
        key={index}
      >
        {board[index]}
      </button>
    )
  }

  return (
    <div className="game">
      <h1>Tic Tac Toe</h1>
      <div className="game-status">
        {getStatusMessage()}
      </div>
      <div className="board">
        {Array(9).fill(null).map((_, index) => renderCell(index))}
      </div>
      <button className="reset-button" onClick={resetGame}>
        Reset Game
      </button>
    </div>
  )
}

export default App
