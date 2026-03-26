import { useGameStore } from "../store.ts";

const Grid = () => {
  const { blocks } = useGameStore();
  const lines = [];

  if (blocks.length > 0) {
    const minId = Math.min(...blocks.map((b) => b.id));
    const maxId = Math.max(...blocks.map((b) => b.id));

    for (let x = minId; x <= maxId + 1; x++) {
      lines.push(
        <mesh key={x} position={[x, 0, 0]}>
          <boxGeometry args={[0.02, 2, 0.02]} />
          <meshBasicMaterial color="black" />
        </mesh>,
      );
    }
  }

  return <>{lines}</>;
};

export default Grid;
