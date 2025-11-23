import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

const Tree = ({ position }) => {
    return (
        <group position={position}>
            {/* Trunk */}
            <mesh position={[0, 2, 0]} castShadow receiveShadow>
                <cylinderGeometry args={[0.3, 0.5, 4, 6]} />
                <meshStandardMaterial color="#3e2723" />
            </mesh>
            {/* Leaves */}
            <mesh position={[0, 4, 0]} castShadow receiveShadow>
                <dodecahedronGeometry args={[1.5]} />
                <meshStandardMaterial color="#2e4e2e" />
            </mesh>
        </group>
    );
};

export const Swamp = () => {
    return (
        <group>
            {/* Murky Water */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.1, 0]} receiveShadow>
                <planeGeometry args={[50, 50]} />
                <meshStandardMaterial color="#1a2e1a" metalness={0.8} roughness={0.2} />
            </mesh>

            {/* Dock/Floor */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
                <planeGeometry args={[8, 8]} />
                <meshStandardMaterial color="#4e342e" />
            </mesh>

            {/* Trees */}
            <Tree position={[-5, -1, -5]} />
            <Tree position={[5, -1, -6]} />
            <Tree position={[-6, -1, 2]} />
            <Tree position={[6, -1, 4]} />
            <Tree position={[0, -1, -8]} />

            {/* Fog */}
            <fog attach="fog" args={["#1a2e1a", 5, 20]} />
        </group>
    );
};
