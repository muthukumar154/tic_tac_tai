import { useEffect, useState } from "react"
import GameBoard from './Components/GameBoard'
import ScoreBoard from './Components/ScoreBoard'
import { aiMoveFromOpenRouter } from './utils/aiOpenRouter'
import { checkWinner } from "./utils/Winner"
const App = () => {

  // state for the 3x3 board (9 cells)
  const [board, setBoard] = useState(Array(9).fill(null));
  //  is the player turn 
  const [isPlayerTurn, setIsplayerTurn] = useState(true);
  // Who win? (x or o)
  const [winner, setWinner] = useState(null);
  // Score track
  const [score, setScore] = useState({ X: 0, O: 0 });

  // When the player click square
  const handleClick = (i) => {

    if (!isPlayerTurn || board[i] || winner) return;

    const newBoard = [...board];
    newBoard[i] = "X";
    setBoard(newBoard)
    setIsplayerTurn(false)
  }

  useEffect(() => {
  
    
    if (winner) return 

    // if someone won 

    const result = checkWinner(board);
  
  
    if (result?.winner) {
      setWinner(result?.winner);
      if (result?.winner === 'X' || result?.winner === 'O') {

        setScore((prev) => ({
          ...prev,
          [result.winner]: prev[result.winner] + 1
        }))

        return;
      }
    }

    if (!isPlayerTurn && !winner) {
      const aiTurn = async () => {
        const aiMove = await aiMoveFromOpenRouter(board);
        if (aiMove !== null && board[aiMove] === null) {
          const newBoard = [...board];
          newBoard[aiMove] = "O";
          setBoard(newBoard);
          setIsplayerTurn(true)
        }
      }
      const timeout = setTimeout(aiTurn, 600)
      return () => clearTimeout(timeout)
    }
  }, [board, isPlayerTurn, winner])

  // restart game 

  const restartGame =()=>{
    setBoard(Array(9).fill(null));
    setIsplayerTurn(true);
    setWinner(null);
  }

  return (
    <div className="min-h-screen bg-[#0F172A] text-white flex flex-col justify-center items-center">
      <h1 className="text-3xl font-bold mb-4">Tic Tac TAI 🤖</h1>
      <ScoreBoard score={score} />
      <GameBoard board={board} handleClick={handleClick} />
      {winner && (
        <div className="mt-4 text-xl">
          {winner === 'Draw' ? "it's a draw" : `${winner} wins!`}
          <button onClick={restartGame} className="ml-4 px-4 py-2 bg-[#38BDF8] rounded text-black hover:bg-[#0EA5E0]">
            Play Again
          </button>
        </div>
      )}
    </div>
  )
}

export default App