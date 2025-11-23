import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { Piano } from "./Piano";
import { Shrek } from "./Shrek";
import { Swamp } from "./Swamp";
import { InputManager } from "./InputManager";
import { SheetMusic } from "./SheetMusic";
import { useGameStore } from "../stores/gameStore";
import { useFrame } from "@react-three/fiber";
import { useRef, useEffect } from "react";
import * as THREE from "three";
import { EffectComposer, Bloom, Vignette, Noise } from "@react-three/postprocessing";

const CameraManager = () => {
    const gameState = useGameStore((state) => state.gameState);
    const cameraRef = useRef();
    const controlsRef = useRef();
    const zoomLevel = useRef(1);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === '=' || e.key === '+') {
                zoomLevel.current = Math.max(0.5, zoomLevel.current - 0.1);
            } else if (e.key === '-') {
                zoomLevel.current = Math.min(2, zoomLevel.current + 0.1);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    useFrame((state, delta) => {
        if (!cameraRef.current) return;

        const targetPos = new THREE.Vector3();
        const targetLookAt = new THREE.Vector3();

        if (gameState === 'intro') {
            // Far away, looking at the hut/swamp
            targetPos.set(0, 5, 15);
            targetLookAt.set(0, 2, 0);
        } else if (gameState === 'menu' || gameState === 'playing' || gameState === 'punishment' || gameState === 'success') {
            // At the piano with zoom
            targetPos.set(0, 3 * zoomLevel.current, 4 * zoomLevel.current);
            targetLookAt.set(0, 1.5, 0);
        }

        // Smooth lerp
        state.camera.position.lerp(targetPos, 2 * delta);
        state.camera.lookAt(targetLookAt); // Simplified lookAt for now

        // Update controls target if they exist
        if (controlsRef.current) {
            controlsRef.current.target.lerp(targetLookAt, 2 * delta);
            controlsRef.current.update();
        }
    });

    return (
        <>
            <PerspectiveCamera makeDefault position={[0, 5, 15]} ref={cameraRef} fov={50} />
            <OrbitControls
                ref={controlsRef}
                enableZoom={false}
                enablePan={false}
                maxPolarAngle={Math.PI / 2}
                enabled={gameState !== 'intro'} // Disable controls during intro
            />
        </>
    );
};

export const Experience = () => {
    return (
        <>
            <InputManager />
            <CameraManager />
            <ambientLight intensity={0.3} />
            <directionalLight position={[5, 10, 5]} intensity={0.8} castShadow shadow-mapSize={[1024, 1024]} />

            <Swamp />

            <group position={[0, -1, 0]}>
                <Piano position={[0, 0, 0]} />
                <SheetMusic position={[0, 0, 0]} />
                <Shrek position={[2, 0, 1.5]} rotation={[0, -0.8, 0]} />
            </group>

            <EffectComposer>
                <Bloom luminanceThreshold={0.5} luminanceSmoothing={0.9} height={300} intensity={0.5} />
                <Vignette eskil={false} offset={0.1} darkness={1.1} />
                <Noise opacity={0.05} />
            </EffectComposer>
        </>
    );
};
