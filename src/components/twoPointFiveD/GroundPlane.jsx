export default function GroundPlane({size = 20,}) {
    return (
        <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -0.02, 0]}
            receiveShadow
        >
            <planeGeometry args={[size, size]} />
            <meshStandardMaterial
                color="#777777"
                roughness={0.65}
                metalness={0.25}
            />
        </mesh>
    );
}