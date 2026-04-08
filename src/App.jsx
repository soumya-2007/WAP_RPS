import { useState } from "react";
import "./App.css";

let Ui = () => {
    const [noOfRounds, setNoOfRounds] = useState(0);
    const [score, setScore] = useState(0);
    const [computerScore, setComputerScore] = useState(0); // ✅ NEW
    const [p1, setP1] = useState("");
    const [p2, setP2] = useState("");
    const [result, setResult] = useState("");

    const [history, setHistory] = useState([]);
    const [streak, setStreak] = useState(0);
    const [showHistory, setShowHistory] = useState(false);
    
    function play(move) {
        const moves = ["Rock", "Paper", "Scissor"];
        const emoji = {
            Rock: "🪨",
            Paper: "📜",
            Scissor: "✂️"
        };

        const compMove = moves[Math.floor(Math.random() * 3)];

        setP1(emoji[move]);
        setP2(emoji[compMove]);
        setNoOfRounds(prev => prev + 1);

        let roundResult = "";

        if (move === compMove) {
            roundResult = "Tie";
            setResult("It's a tie");
            setStreak(0);
        } 
        else if (
            (move === "Rock" && compMove === "Scissor") ||
            (move === "Paper" && compMove === "Rock") ||
            (move === "Scissor" && compMove === "Paper")
        ) {
            roundResult = "You Win";
            setResult("You win!");
            setScore(prev => prev + 1);
            setStreak(prev => prev + 1);
        } 
        else {
            roundResult = "You Lose";
            setResult("Computer wins!");
            setComputerScore(prev => prev + 1); // ✅ FIX
            setStreak(0);
        }

        setHistory(prev => [
            {
                player: emoji[move],
                computer: emoji[compMove],
                result: roundResult
            },
            ...prev
        ]);
    }

    function resetGame() {
        setP1("");
        setP2("");
        setResult("");
        setScore(0);
        setComputerScore(0); // ✅ RESET
        setNoOfRounds(0);
        setHistory([]);
        setStreak(0);
        setShowHistory(false);
    }

    return (
        <div className="rps">
            <div className="container">

                <h2>🎮 Rock Paper Scissors</h2>

                <div className="buttons">
                    <button onClick={() => play("Rock")}>🪨</button>
                    <button onClick={() => play("Paper")}>📜</button>
                    <button onClick={() => play("Scissor")}>✂️</button>
                </div>

                <div className="resultCard">
                    <h2 className="moves">
                        {p1 || "❔"} vs {p2 || "❔"}
                    </h2>

                    <h3 className="result">
                        {result || "Make your move!"}
                    </h3>

                    <div className="score">
                        <p>Your Score: {score}</p>
                        <p>Computer Score: {computerScore}</p> {/* ✅ FIX */}
                        <p>Total Rounds: {noOfRounds}</p>
                        <p>Streak: {streak}</p>
                    </div>
                </div>

                <button 
                    onClick={() => setShowHistory(prev => !prev)}
                    disabled={history.length === 0}
                >
                    📜 {showHistory ? "Hide History" : "Show History"}
                </button>

                {showHistory && history.length > 0 && (
                    <div className="historyContainer">
                        <h3>📜 Move History</h3>

                        <ul>
                            {history.map((h, index) => (
                                <li
                                    key={index}
                                    style={{
                                        color:
                                            h.result === "You Win" ? "green" :
                                            h.result === "You Lose" ? "red" : "gray"
                                    }}
                                >
                                    {h.player} vs {h.computer} → {h.result}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <button className="reset" onClick={resetGame}>
                    Reset Game
                </button>

            </div>
        </div>
    );
};

export default Ui;