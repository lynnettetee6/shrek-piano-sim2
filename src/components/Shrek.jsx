import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGameStore } from "../stores/gameStore";
import * as THREE from "three";

export const Shrek = (props) => {
    const group = useRef();
    const rightArm = useRef();
    const head = useRef();
    const gameState = useGameStore((state) => state.gameState);

    useFrame((state, delta) => {
        if (gameState === 'punishment') {
            // Slap animation
            rightArm.current.rotation.z = THREE.MathUtils.lerp(rightArm.current.rotation.z, -1.5, 10 * delta);
            // Shake head
            head.current.rotation.y = Math.sin(state.clock.elapsedTime * 20) * 0.2;
        } else if (gameState === 'success') {
            // Kiss animation (lean forward)
            group.current.position.z = THREE.MathUtils.lerp(group.current.position.z, 3, 2 * delta);
            group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, -0.5, 2 * delta);
        } else {
            // Reset
            rightArm.current.rotation.z = THREE.MathUtils.lerp(rightArm.current.rotation.z, -0.2, 5 * delta);
            head.current.rotation.y = THREE.MathUtils.lerp(head.current.rotation.y, 0, 5 * delta);
            // Idle breathing
            group.current.position.y = Math.sin(state.clock.elapsedTime) * 0.05;
        }
    });

    return (
        <group ref={group} {...props} dispose={null}>
            {/* Body */}
            <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
                <boxGeometry args={[1.2, 1.5, 0.8]} />
                <meshStandardMaterial color="#c5a086" /> {/* Shirt */}
            </mesh>

            {/* Head */}
            <group ref={head} position={[0, 2.6, 0]}>
                <mesh castShadow receiveShadow>
                    <boxGeometry args={[0.6, 0.7, 0.6]} />
                    <meshStandardMaterial color="#76c34e" /> {/* Green Skin */}
                </mesh>
                {/* Ears */}
                <mesh position={[0.35, 0, 0]} castShadow receiveShadow>
                    <cylinderGeometry args={[0.05, 0.02, 0.3]} rotation={[0, 0, -Math.PI / 3]} />
                    <meshStandardMaterial color="#76c34e" />
                </mesh>
                <mesh position={[-0.35, 0, 0]} castShadow receiveShadow>
                    <cylinderGeometry args={[0.05, 0.02, 0.3]} rotation={[0, 0, Math.PI / 3]} />
                    <meshStandardMaterial color="#76c34e" />
                </mesh>
            </group>

            {/* Arms */}
            <group ref={rightArm} position={[0.7, 1.8, 0]}>
                <mesh position={[0, -0.5, 0]} castShadow receiveShadow>
                    <boxGeometry args={[0.3, 1, 0.3]} />
                    <meshStandardMaterial color="#76c34e" />
                </mesh>
            </group>

            <mesh position={[-0.7, 1.8, 0]} rotation={[0, 0, 0.2]} castShadow receiveShadow>
                <boxGeometry args={[0.3, 1, 0.3]} />
                <meshStandardMaterial color="#76c34e" />
            </mesh>

            {/* Legs */}
            <mesh position={[0.3, 0.5, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.35, 1, 0.4]} />
                <meshStandardMaterial color="#5d4037" /> {/* Pants */}
            </mesh>
            <mesh position={[-0.3, 0.5, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.35, 1, 0.4]} />
                <meshStandardMaterial color="#5d4037" />
            </mesh>
        </group>
    );
};
