// Scene25D.jsx

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import GroundPlane from "./GroundPlane";
import DustParticles3D from "./DustParticles3D";

import sampleData from "../../data/twoPointFiveD/sampleData25D";

export default function Scene25D() {
    return (
        <>
            <Canvas
                camera={{
                    position: [0, 12, 16],
                    fov: 45,
                    near: 0.1,
                    far: 100,
                }}
                shadows
            >
            <ambientLight intensity={0.7} />

            <directionalLight
                position={[5, 10, 5]}
                intensity={1.2}
                castShadow
            />

            <GroundPlane size={20} />

            <DustParticles3D
                data={sampleData}
                radius={0.12}
                minHeight={0.15}
                maxHeight={2.5}
            />

            <OrbitControls
                target={[0, 0, 0]}
                minPolarAngle={0.1}
                maxPolarAngle={Math.PI / 2.1}
            />
            </Canvas>
        </>
    );
}