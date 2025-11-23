import { create } from 'zustand';

export const useGameStore = create((set) => ({
    gameState: 'intro', // intro, menu, playing, punishment, success
    currentSongIndex: 0,
    currentNoteIndex: 0, // Track note progress in store
    score: 0,
    activeKeys: [], // Array of currently pressed keys (e.g., ['C3', 'E3'])

    setGameState: (state) => set({ gameState: state }),
    setScore: (score) => set({ score }),
    setCurrentSongIndex: (index) => set({ currentSongIndex: index }),
    setCurrentNoteIndex: (index) => set({ currentNoteIndex: index }),
    resetGame: () => set({ currentNoteIndex: 0, score: 0 }),

    addActiveKey: (note) => set((state) => ({
        activeKeys: [...state.activeKeys, note]
    })),

    removeActiveKey: (note) => set((state) => ({
        activeKeys: state.activeKeys.filter((k) => k !== note)
    })),
}));
