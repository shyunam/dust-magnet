// DustParticles3D.jsx

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { mapToHeight } from "../../data/twoPointFiveD/dataUtils";


const CATEGORY_COLORS = {
    A: "#4f8fc9",
    B: "#e09b48",
    C: "#65a879",
};

export default function DustParticles3D({
    data,
    radius = 0.12,
    minHeight = 0.15,
    maxHeight = 2.5,
}) {
    const meshRef = useRef();

    // Find the global attribute range.
    const values = useMemo(
    () => data.map((d) => d.heightValue),
    [data]
    );

    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);

    // Reuse one temporary Object3D to build instance matrices.
    const dummy = useMemo(
    () => new THREE.Object3D(),
    []
    );

    useEffect(() => {
    const mesh = meshRef.current;

    if (!mesh) return;

    data.forEach((particle, index) => {
        const height = mapToHeight(
        particle.heightValue,
        minValue,
        maxValue,
        minHeight,
        maxHeight
        );

        // Place the cylinder so its bottom touches y = 0.
        dummy.position.set(
        particle.x,
        height / 2,
        particle.z
        );

        dummy.scale.set(1, height, 1);

        dummy.updateMatrix();

        mesh.setMatrixAt(index, dummy.matrix);

        // Map the nominal category to a categorical color.
        const color = new THREE.Color(
        CATEGORY_COLORS[particle.category] ?? "#999999"
        );

        mesh.setColorAt(index, color);
    });

    mesh.instanceMatrix.needsUpdate = true;

    if (mesh.instanceColor) {
        mesh.instanceColor.needsUpdate = true;
    }

    mesh.computeBoundingSphere();
    }, [
        data,
        minValue,
        maxValue,
        minHeight,
        maxHeight,
        dummy,
    ]);

    if (data.length === 0) return null;

    return (
    <instancedMesh
        key={data.length}
        ref={meshRef}
        args={[undefined, undefined, data.length]}
    >
        <cylinderGeometry
            args={[radius, radius, 1, 16]}
        />

        <meshStandardMaterial roughness={0.55} metalness={0.1}/>
    </instancedMesh>
    );
}   