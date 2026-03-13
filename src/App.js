import React, { useState } from 'react';
import rockImage from './rock.png';
import paperImage from './paper.png';
import scissorsImage from './scissors.png';

function App() {
  const choices = ['rock', 'paper', 'scissors'];
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState('');
  const [playerWins, setPlayerWins] = useState(0);
  const [computerWins, setComputerWins] = useState(0);

  const handlePlayerChoice = (choice) => {
    const computerPick = choices[Math.floor(Math.random() * 3)];
    setPlayerChoice(choice);
    setComputerChoice(computerPick);
    determineWinner(choice, computerPick);
  };

  const determineWinner = (player, computer) => {
    if (player === computer) {
      setResult("It's a draw!");
    } else if (
      (player === 'rock' && computer === 'scissors') ||
      (player === 'paper' && computer === 'rock') ||
      (player === 'scissors' && computer === 'paper')
    ) {
      setResult('You win!');
      setPlayerWins(playerWins + 1);
    } else {
      setResult('Computer wins!');
      setComputerWins(computerWins + 1);
    }
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult('');
  };

  const getImage = (choice) => {
    if (choice === 'rock') return rockImage;
    if (choice === 'paper') return paperImage;
    return scissorsImage;
  };

  return (
    <div className="App">
      <h1>Rock! Paper! Scissors!</h1>
      <div className="scoreboard">
        <p>Player Wins: {playerWins}</p>
        <p>Computer Wins: {computerWins}</p>
      </div>
      <div className="choices">
        {choices.map((choice) => (
          <div key={choice} className="choice">
            <img
              src={getImage(choice)}
              alt={choice}
              className={choice === 'rock' ? 'choice-image rock-image' : 'choice-image'}
            />
            <button onClick={() => handlePlayerChoice(choice)} className="choice-button">
              {choice.charAt(0).toUpperCase() + choice.slice(1)}
            </button>
          </div>
        ))}
      </div>
      {playerChoice && computerChoice && (
        <div className="result">
          <div className="choice-result">
            <img src={getImage(playerChoice)} alt={playerChoice} className="choice-image player-choice" />
            <p>Your choice</p>
          </div>
          <div className="choice-result">
            <img src={getImage(computerChoice)} alt={computerChoice} className="choice-image computer-choice" />
            <p>Computer's choice</p>
          </div>
          <h2>{result}</h2>
        </div>
      )}
      <button onClick={resetGame} className="reset-button">Reset</button>
    </div>
  );
}

export default App;