import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { Group } from "three";
import { useGameStore } from "../store.ts";

const Player = () => {
  const groupRef = useRef<Group>(null);
  const swordRef = useRef<Group>(null);
  const { playerPosition, playerAction } = useGameStore();

  const { scene: playerScene } = useGLTF("/models/player.glb");
  const { scene: swordScene } = useGLTF("/models/espada.glb");

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.position.set(...playerPosition);
    }
    if (swordRef.current) {
      if (playerAction === "attacking") {
        swordRef.current.rotation.z = Math.sin(Date.now() * 0.01) * 0.5;
      } else {
        swordRef.current.rotation.z = 0;
      }
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={playerScene} scale={0.5} position={[0.2, 0.15, 0]} rotation={[2, 1.6, -2]}/>
      <group ref={swordRef}>
        <primitive object={swordScene} scale={0.1} position={[0.4, 0.7, 0.3]} rotation={[0, -2.3, 1]} />
      </group>
    </group>
  );
};

export default Player;
