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
          {/* <mesh position={[1, 0, 0.2]}>
            <primitive object={grama} scale={1} position={[-0.5, -1.3, -0.7]} />
          </mesh> */}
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
            <meshBasicMaterial color="blue" />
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
            <meshBasicMaterial color="red" />
          </mesh>

          {/* Grass under monster block */}
          <mesh position={[0, -1.5, 0]}>
            <boxGeometry args={[0.5, 0.5, 0.5]} />
            <meshBasicMaterial color="green" />
          </mesh>
        </mesh>
      )}

      {block.type === "monster" && clearedBlocks.has(block.id) && (
        <mesh position={[0, 0.5, 0]}>
          {/* Modelo já limpo, aparece apenas o marcador de checagem */}
          <mesh position={[0, -0.5, 0]}>
            <boxGeometry args={[0.5, 0.5, 0.5]} />
            <meshBasicMaterial color="red" transparent opacity={0.5} />
          </mesh>
          <mesh position={[0, -1.5, 0]}>
            <boxGeometry args={[0.5, 0.5, 0.5]} />
            <meshBasicMaterial color="green" transparent opacity={0.3} />
          </mesh>
        </mesh>
      )}
    </group>
  );
};

export default Block;
