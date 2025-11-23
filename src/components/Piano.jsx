import { useRef } from "react";
import { useGameStore } from "../stores/gameStore";
import { useGameLogic } from "../hooks/useGameLogic";

export const Piano = (props) => {
    const group = useRef();
    const activeKeys = useGameStore((state) => state.activeKeys);
    const { handleInput, handleRelease } = useGameLogic();

    const isKeyPressed = (note) => activeKeys.includes(note);

    const onPointerDown = (e, note) => {
        e.stopPropagation();
        handleInput(note);
    };

    const onPointerUp = (e, note) => {
        e.stopPropagation();
        handleRelease(note);
    };

    const onPointerOut = (e, note) => {
        // Also release if dragging out of the key
        if (isKeyPressed(note)) {
            handleRelease(note);
        }
    };

    return (
        <group ref={group} {...props} dispose={null}>
            {/* Piano Body */}
            <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
                <boxGeometry args={[3, 0.5, 1.5]} />
                <meshStandardMaterial color="#3e2723" />
            </mesh>

            {/* Piano Legs */}
            <mesh position={[-1.2, 0.75, 0.5]} castShadow receiveShadow>
                <boxGeometry args={[0.2, 1.5, 0.2]} />
                <meshStandardMaterial color="#271c19" />
            </mesh>
            <mesh position={[1.2, 0.75, 0.5]} castShadow receiveShadow>
                <boxGeometry args={[0.2, 1.5, 0.2]} />
                <meshStandardMaterial color="#271c19" />
            </mesh>
            <mesh position={[-1.2, 0.75, -0.5]} castShadow receiveShadow>
                <boxGeometry args={[0.2, 1.5, 0.2]} />
                <meshStandardMaterial color="#271c19" />
            </mesh>
            <mesh position={[1.2, 0.75, -0.5]} castShadow receiveShadow>
                <boxGeometry args={[0.2, 1.5, 0.2]} />
                <meshStandardMaterial color="#271c19" />
            </mesh>

            {/* Keys Container */}
            <mesh position={[0, 1.6, 0.4]} castShadow receiveShadow>
                <boxGeometry args={[2.8, 0.2, 0.5]} />
                <meshStandardMaterial color="#1a1a1a" />
            </mesh>

            {/* White Keys */}
            {['C3', 'D3', 'E3', 'F3', 'G3', 'A3', 'B3', 'C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4'].map((note, i) => (
                <mesh
                    key={note}
                    position={[-1.3 + i * 0.2, isKeyPressed(note) ? 1.72 : 1.75, 0.5]}
                    castShadow
                    receiveShadow
                    onPointerDown={(e) => onPointerDown(e, note)}
                    onPointerUp={(e) => onPointerUp(e, note)}
                    onPointerOut={(e) => onPointerOut(e, note)}
                >
                    <boxGeometry args={[0.18, 0.1, 0.6]} />
                    <meshStandardMaterial color={isKeyPressed(note) ? "#ffff00" : "#f0f0f0"} />
                </mesh>
            ))}

            {/* Black Keys */}
            {[
                { note: 'C#3', offset: 0 }, { note: 'D#3', offset: 1 },
                { note: 'F#3', offset: 3 }, { note: 'G#3', offset: 4 }, { note: 'A#3', offset: 5 },
                { note: 'C#4', offset: 7 }, { note: 'D#4', offset: 8 },
                { note: 'F#4', offset: 10 }, { note: 'G#4', offset: 11 }, { note: 'A#4', offset: 12 },
            ].map((keyData, i) => (
                <mesh
                    key={keyData.note}
                    position={[-1.2 + keyData.offset * 0.2, isKeyPressed(keyData.note) ? 1.82 : 1.85, 0.35]}
                    castShadow
                    receiveShadow
                    onPointerDown={(e) => onPointerDown(e, keyData.note)}
                    onPointerUp={(e) => onPointerUp(e, keyData.note)}
                    onPointerOut={(e) => onPointerOut(e, keyData.note)}
                >
                    <boxGeometry args={[0.12, 0.1, 0.4]} />
                    <meshStandardMaterial color={isKeyPressed(keyData.note) ? "#ffff00" : "#111"} />
                </mesh>
            ))}
        </group>
    );
};
