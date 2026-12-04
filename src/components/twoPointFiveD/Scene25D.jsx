import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import GroundPlane from "./GroundPlane";

export default function Scene25D() {
  return (
    <Canvas
      camera={{
        position: [0, 12, 16],
        fov: 45,
        near: 0.1,
        far: 1000,
      }}
      shadows
    >
      <ambientLight intensity={0.7} />

      <directionalLight
        position={[5, 10, 5]}
        intensity={1.5}
        castShadow
      />

      <GroundPlane />

      <OrbitControls
        enablePan
        enableZoom
        enableRotate
        minPolarAngle={0.1}
        maxPolarAngle={Math.PI / 2.1}
      />
    </Canvas>
  );
}