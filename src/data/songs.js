export const SONGS = [
    {
        title: "All Star (Shrek Intro)",
        duration: "0:15",
        difficulty: 1,
        notes: [
            { note: "F#3", time: 0, duration: 0.5 },
            { note: "C#4", time: 0.5, duration: 0.5 },
            { note: "A#3", time: 1.0, duration: 0.5 },
            { note: "F#3", time: 1.5, duration: 0.5 },
            // ... simplified for MVP
        ]
    },
    {
        title: "The GigaChad Theme",
        duration: "0:25",
        difficulty: 2,
        notes: [
            { note: "E3", time: 0, duration: 0.5 },
            { note: "B3", time: 0.5, duration: 0.5 },
            { note: "G3", time: 1.0, duration: 0.5 },
            { note: "E3", time: 1.5, duration: 0.5 },
            { note: "B3", time: 2.0, duration: 0.5 },
            { note: "G3", time: 2.5, duration: 0.5 },
            { note: "D3", time: 3.0, duration: 0.5 },
            { note: "A3", time: 3.5, duration: 0.5 },
        ]
    },
    {
        title: "Spooky Scary Skeletons",
        duration: "0:35",
        difficulty: 3,
        notes: [
            { note: "B3", time: 0, duration: 0.25 },
            { note: "B3", time: 0.25, duration: 0.25 },
            { note: "A3", time: 0.5, duration: 0.25 },
            { note: "B3", time: 0.75, duration: 0.25 },
            { note: "D4", time: 1.0, duration: 0.25 },
            { note: "B3", time: 1.25, duration: 0.25 },
            { note: "F#3", time: 1.75, duration: 0.5 },
        ]
    },
    {
        title: "Never Gonna Give You Up",
        duration: "0:45",
        difficulty: 5,
        notes: [
            // Chorus start
            { note: "C4", time: 0, duration: 0.25 },
            { note: "D4", time: 0.25, duration: 0.25 },
            { note: "F4", time: 0.5, duration: 0.25 },
            { note: "D4", time: 0.75, duration: 0.25 },
            { note: "A4", time: 1.0, duration: 0.5 },
            { note: "G4", time: 1.5, duration: 0.5 },

            { note: "C4", time: 2.25, duration: 0.25 },
            { note: "D4", time: 2.5, duration: 0.25 },
            { note: "F4", time: 2.75, duration: 0.25 },
            { note: "D4", time: 3.0, duration: 0.25 },
            { note: "G4", time: 3.25, duration: 0.5 },
            { note: "F4", time: 3.75, duration: 0.25 },
            { note: "E4", time: 4.0, duration: 0.25 },
            { note: "D4", time: 4.25, duration: 0.25 },
        ]
    }
];

export const KEY_MAPPING = {
    'a': 'C3', 'w': 'C#3', 's': 'D3', 'e': 'D#3', 'd': 'E3', 'f': 'F3', 't': 'F#3',
    'g': 'G3', 'y': 'G#3', 'h': 'A3', 'u': 'A#3', 'j': 'B3',
    'k': 'C4', 'o': 'C#4', 'l': 'D4', 'p': 'D#4', ';': 'E4', "'": 'F4'
    // Add more as needed based on PRD
};
