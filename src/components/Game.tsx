import { Canvas } from "@react-three/fiber";
import { useEffect } from "react";
import { useGameStore } from "../store.ts";
import Player from "./Player";
import Block from "./Block";
import UI from "./UI";
import CameraController from "./CameraController";
import Grid from "./Grid";

const Game = () => {
  const { blocks, addBlock, isGameOver, resetGame } = useGameStore();

  useEffect(() => {
    // Initialize blocks without consecutive repetitions.
    const getRandomType = (previousType?: string) => {
      let type: "grass" | "monster" | "lava";

      do {
        const r = Math.random();
        type = r < 0.7 ? "grass" : r < 0.85 ? "monster" : "lava";
      } while (type === previousType);

      return type;
    };

    let prevType: "grass" | "monster" | "lava" | undefined;
    for (let i = 0; i < 10; i++) {
      let type: "grass" | "monster" | "lava";

      if (i < 5 || i === 0) {
        // First block is always grass
        type = "grass";
      } else {
        type = getRandomType(prevType);
      }

      addBlock({
        id: i,
        type,
        position: [i, 0, 0],
      });
      prevType = type;
    }
  }, [addBlock]);

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (isGameOver) {
        if (event.code === "Space") {
          resetGame();
        }
        return;
      }
      if (event.code === "Space") {
        useGameStore.getState().advance();
      } else if (event.code === "ArrowUp") {
        useGameStore.getState().jump();
      } else if (event.code === "ArrowDown") {
        const state = useGameStore.getState();
        const nextIndex = state.blockIndex + 1;
        const nextBlock = state.blocks.find((b) => b.id === nextIndex);
        if (nextBlock && nextBlock.type === "monster") {
          useGameStore.getState().setActionPerformed("attack");
        }
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [isGameOver, resetGame]);

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Canvas camera={{ position: [2, 1, 5], fov: 85 }}>
        <CameraController />
        <ambientLight intensity={0.5} />
        <directionalLight position={[16, 10, 5]} />
        <Player />
        {blocks.map((block) => (
          <Block key={block.id} block={block} />
        ))}
        <Grid />
      </Canvas>
      <UI />
    </div>
  );
};

export default Game;
