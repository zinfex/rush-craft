import type { Block as BlockType } from "../store.ts";
import { useGameStore } from "../store.ts";
import { useGLTF } from "@react-three/drei";

interface BlockProps {
  block: BlockType;
}

const Block = ({ block }: BlockProps) => {
  const { clearedBlocks } = useGameStore();

  const { scene: grama } = useGLTF("/models/block.glb");
  const { scene: zumbi } = useGLTF("/models/monster.glb");
  const { scene: quebrado } = useGLTF("/models/broken.glb");

  return (
    <group position={block.position}>
      {block.type === "grass" && (
        <mesh position={[0, 0.5, 0]}>
          <primitive
            object={grama}
            scale={1}
            position={[0, -1.3, 0]}
            rotation={[2, 1.6, -2]}
          />
          {/* Grass block */}
          <mesh position={[0, -0.5, 0]}>
            <boxGeometry args={[0.5, 0.5, 0.5]} />
            <meshBasicMaterial color="green" />
          </mesh>
        </mesh>
      )}

      {block.type === "lava" && (
        <mesh position={[0, 0.5, 0]}>
          <primitive
            object={quebrado}
            scale={1}
            position={[0, -1.3, 0]}
            rotation={[2, 1.6, -2]}
          />
          {/* Lava block */}
          <mesh position={[0, -0.5, 0]}>
            <boxGeometry args={[0.5, 0.5, 0.5]} />
            <meshBasicMaterial color="red" />
          </mesh>
        </mesh>
      )}

      {block.type === "monster" && !clearedBlocks.has(block.id) && (
        <mesh position={[0, 0.5, 0]}>
          <primitive
            object={zumbi}
            scale={0.4}
            position={[0, -0.3, 0]}
            rotation={[2, 1.6, -2]}
          />
          {/* Monster (zumbi) block */}
          <mesh position={[0, -0.5, 0]}>
            <boxGeometry args={[0.5, 0.5, 0.5]} />
            <meshBasicMaterial color="blue" />
          </mesh>
          <primitive
            object={grama}
            scale={1}
            position={[0, -1.3, 0]}
            rotation={[2, 1.6, -2]}
          />
          {/* Grass under monster block */}
          <mesh position={[0, -1.5, 0]}>
            <boxGeometry args={[0.5, 0.5, 0.5]} />
            <meshBasicMaterial color="green" />
          </mesh>
        </mesh>
      )}
    </group>
  );
};

export default Block;
