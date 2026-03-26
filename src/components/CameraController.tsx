import { useFrame, useThree } from "@react-three/fiber";
import { useGameStore } from "../store.ts";

const CameraController = () => {
  const { camera } = useThree();
  const { playerPosition } = useGameStore();

  useFrame(() => {
    camera.position.set(playerPosition[0] + 3 , 3, 4);
    camera.lookAt(playerPosition[0], 0, 0);
  });

  return null;
};



export default CameraController;
