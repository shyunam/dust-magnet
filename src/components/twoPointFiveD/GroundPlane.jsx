export default function GroundPlane() {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0, 0]}
      receiveShadow
    >
      <planeGeometry args={[20, 20]} />

      <meshStandardMaterial
        color="#aeb5bd"
        roughness={0.65}
        metalness={0.55}
      />
    </mesh>
  );
}