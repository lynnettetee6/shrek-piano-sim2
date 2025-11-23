import { useRef } from "react";
import { useGameStore } from "../stores/gameStore";
import { SONGS } from "../data/songs";
import { Text } from "@react-three/drei";

export const SheetMusic = (props) => {
    const currentSongIndex = useGameStore((state) => state.currentSongIndex);
    const currentNoteIndex = useGameStore((state) => state.currentNoteIndex);
    const song = SONGS[currentSongIndex];

    if (!song) return null;

    return (
        <group {...props}>
            {/* Music Stand */}
            <mesh position={[0, 2, 0.3]} rotation={[-0.2, 0, 0]} castShadow receiveShadow>
                <boxGeometry args={[1, 0.8, 0.05]} />
                <meshStandardMaterial color="#3e2723" />
            </mesh>

            {/* Paper */}
            <mesh position={[0, 2, 0.33]} rotation={[-0.2, 0, 0]}>
                <planeGeometry args={[0.9, 0.7]} />
                <meshStandardMaterial color="#f5f5dc" />
            </mesh>

            {/* Song Title */}
            <Text
                position={[0, 2.25, 0.34]}
                rotation={[-0.2, 0, 0]}
                fontSize={0.08}
                color="black"
                anchorX="center"
                anchorY="middle"
            >
                {song.title}
            </Text>

            {/* Notes (Paginated visualization) */}
            {(() => {
                const pageSize = 4;
                const currentPage = Math.floor(currentNoteIndex / pageSize);
                const startIndex = currentPage * pageSize;
                const visibleNotes = song.notes.slice(startIndex, startIndex + pageSize);

                return visibleNotes.map((noteData, i) => {
                    const originalIndex = startIndex + i;
                    const isCurrent = originalIndex === currentNoteIndex;
                    const isPast = originalIndex < currentNoteIndex;

                    return (
                        <Text
                            key={originalIndex}
                            position={[-0.3 + (i % 4) * 0.2, 2.1, 0.34]} // Fixed Y position for single row
                            rotation={[-0.2, 0, 0]}
                            fontSize={0.06}
                            color={isCurrent ? "red" : isPast ? "#aaa" : "black"}
                            outlineWidth={isCurrent ? 0.005 : 0}
                            outlineColor="yellow"
                        >
                            {noteData.note}
                        </Text>
                    );
                });
            })()}
        </group>
    );
};
