import { useState } from 'react'
import './App.css'
import Square from './components/Square'

const TURNS = {
  X: 'x',
  O: 'o'
}

const WINNER_COMBOS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
]

function App() {
  const [board, setBoard] = useState(Array(9).fill(null))

  const [turn, setTurn] = useState(TURNS.X)

  const [winner, setWinner] = useState<string | boolean | null>(null) //si es null no hay ganador, si es false es empate, si es true hay un ganador

  const checkWinner = (boardToCheck: string[]) => {
    //revisamos todas las combinaciones ganadoras
    for (const combo of WINNER_COMBOS) {
      const [a, b, c] = combo
      if (boardToCheck[a] && boardToCheck[a] === boardToCheck[b] && boardToCheck[a] === boardToCheck[c]) {
        return boardToCheck[a]
      }
    }
    //no hay ganador
    return null; 
  }
  
  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setTurn(TURNS.X)
    setWinner(null)
  }

  const updateBoard = (index: number) => {
    if (board[index]) return  //si la casilla ya tiene algo, no se actualiza el tablero
    const newBoard = [...board]
    //actualizamos el tablero
    newBoard[index] = turn
    setBoard(newBoard)

    //cambiamos el turno
    const newTurn = turn === TURNS.X ? TURNS.O : TURNS.X;

    setTurn(newTurn);

    //revisamos si hay ganador
    const newWinner = checkWinner(newBoard)
    if (newWinner) {
      setWinner(newWinner) //actualizamos el estado del ganador
    } else if (!newBoard.includes(null)) {    
      setWinner(false) //si no hay ganador y el tablero está lleno, es un empate
    } 
  }  

  return (
    <main className='board'>
      <h1>Tic Tac Toe</h1>
      <button onClick={resetGame}>Reiniciar juego</button>
      <section className='game'>
        {
          board.map((_, index) => {
            return (
              <Square
                key={index}
                index={index}
                updateBoard={updateBoard}
              >
                {board[index]}
              </Square>
            )
          })
        }
      </section>

      <section className='turn'>
        <Square isSelected={turn === TURNS.X}>
          {TURNS.X}
        </Square>
        <Square isSelected={turn === TURNS.O}>
          {TURNS.O}
        </Square>
      </section>

      {/* Renderizado condicional del mensaje de ganador o empate */}
      {
        winner !== null && (
          <section className='winner'>
            <div className='text'>
              <h2>{winner === false ? 'Empate' : 'Gano: '}</h2>
            </div>

            <header className='win'>
              {winner && <Square>{winner}</Square>}
            </header>

            <footer>
              <button onClick={resetGame}>Empezar de nuevo</button>
            </footer>
          </section>
        )
      }

    </main>
  )
}

export default App
