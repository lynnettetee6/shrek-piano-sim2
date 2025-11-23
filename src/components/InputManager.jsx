import { useEffect } from 'react';
import { useGameStore } from '../stores/gameStore';
import { KEY_MAPPING } from '../data/songs';
import { useGameLogic } from '../hooks/useGameLogic';

export const InputManager = () => {
    const { gameState, resetGame } = useGameStore();
    const { handleInput, handleRelease } = useGameLogic();

    useEffect(() => {
        if (gameState === 'playing') {
            resetGame();
        }
    }, [gameState, resetGame]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            // Allow interaction in other states too, but logic is handled in hook
            const key = e.key.toLowerCase();
            const note = KEY_MAPPING[key];

            if (note && !e.repeat) {
                handleInput(note);
            }
        };

        const handleKeyUp = (e) => {
            const key = e.key.toLowerCase();
            const note = KEY_MAPPING[key];

            if (note) {
                handleRelease(note);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, [handleInput, handleRelease]);

    return null;
};
