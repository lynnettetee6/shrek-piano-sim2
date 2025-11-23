import * as Tone from 'tone';
import { useEffect, useRef } from 'react';

export const useAudio = () => {
    const synth = useRef(null);

    useEffect(() => {
        synth.current = new Tone.PolySynth(Tone.Synth, {
            oscillator: {
                type: "triangle"
            },
            envelope: {
                attack: 0.005,
                decay: 0.1,
                sustain: 0.3,
                release: 1
            }
        }).toDestination();

        // Add a bit of reverb for that "hall" feel
        const reverb = new Tone.Reverb(1.5).toDestination();
        synth.current.connect(reverb);

        return () => {
            synth.current?.dispose();
        };
    }, []);

    const playNote = (note) => {
        if (Tone.context.state !== 'running') {
            Tone.start();
        }
        synth.current?.triggerAttackRelease(note, "8n");
    };

    const playWrongNote = () => {
        const noise = new Tone.NoiseSynth().toDestination();
        noise.triggerAttackRelease("16n");
    };

    return { playNote, playWrongNote };
};
