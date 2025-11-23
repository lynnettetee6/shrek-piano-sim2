import { useGameStore } from '../stores/gameStore';
import { SONGS } from '../data/songs';
import { useAudio } from './useAudio';

export const useGameLogic = () => {
    const {
        gameState,
        setGameState,
        currentSongIndex,
        score,
        setScore,
        currentNoteIndex,
        setCurrentNoteIndex,
        addActiveKey,
        removeActiveKey
    } = useGameStore();

    const { playNote, playWrongNote } = useAudio();

    const handleInput = (note) => {
        // Always play sound and visual
        addActiveKey(note);
        playNote(note);

        // Game Logic only if playing
        if (gameState === 'playing') {
            const song = SONGS[currentSongIndex];
            const targetNote = song.notes[currentNoteIndex];

            if (targetNote && note === targetNote.note) {
                // Correct Note
                setScore(score + 100);
                const nextIndex = currentNoteIndex + 1;
                setCurrentNoteIndex(nextIndex);

                if (nextIndex >= song.notes.length) {
                    setGameState('success');
                }
            } else {
                // Wrong Note
                playWrongNote();
                setScore(Math.max(0, score - 100)); // Deduct points, but don't go below 0
                setGameState('punishment');
                setTimeout(() => {
                    setGameState('playing');
                }, 1000);
            }
        }
    };

    const handleRelease = (note) => {
        removeActiveKey(note);
    };

    return { handleInput, handleRelease };
};
