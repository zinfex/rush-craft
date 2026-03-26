import { useEffect } from "react";
import { useGameStore } from "../store.ts";

const UI = () => {
  const { score, isGameOver, gameOverReason } = useGameStore();

  const reasonMessage =
    gameOverReason === "lava"
      ? "Você caiu na lava"
      : gameOverReason === "monster"
        ? "Você foi atacado pelo monstro"
        : "";

  const scoreMax = localStorage.getItem("scoreMax");

    useEffect(() => {
        if (isGameOver) {
            if (score > Number(scoreMax) || !scoreMax) {
            localStorage.setItem("scoreMax", String(Math.max(score, Number(scoreMax) || 0)));
        }
    }}, [isGameOver, score, scoreMax]);

  return (
    <>
      <span
        style={{
          position: "absolute",
          bottom: 50,
          left: "35%",
          width: 200,
          color: "white",
          fontSize: "24px",
          fontFamily: "Arial",
        }}
      >
        Passo: SPACE <br /> Atacar: ↓ <br /> Pular: ↑
      </span>

      <div
        style={{
          position: "absolute",
          top: 50,
          left: "45%",
          color: "white",
          fontSize: "24px",
          fontFamily: "Arial",
        }}
      >
        Passos: {score}
        
        <br />
        
        Recorde: {scoreMax || 0}

        {isGameOver && (
          <div
            style={{
              position: "absolute",
              top: "200px",
              left: "45%",
              width: "240px",
              transform: "translate(-50%, -50%)",
              background: "rgba(0,0,0,0.8)",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <h2>Game Over</h2>
            <p>Final Score: {score}</p>
            {reasonMessage && <p>{reasonMessage}</p>}
            <p>Press Space to Restart</p>
          </div>
        )}
      </div>
    </>
  );
};

export default UI;
