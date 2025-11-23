import { useGameStore } from "../../stores/gameStore";
import { SONGS } from "../../data/songs";

export const Interface = () => {
    const { gameState, setGameState, currentSongIndex, setCurrentSongIndex, score } = useGameStore();
    const currentSong = SONGS[currentSongIndex];

    const handleNextSong = () => {
        setCurrentSongIndex((currentSongIndex + 1) % SONGS.length);
    };

    const handlePrevSong = () => {
        setCurrentSongIndex((currentSongIndex - 1 + SONGS.length) % SONGS.length);
    };

    const handleStartGame = () => {
        setGameState('playing');
    };

    if (gameState === 'intro') {
        return (
            <div className="ui-container intro">
                <h1>Shrek's Piano Masterclass</h1>
                <button onClick={() => setGameState('menu')}>Start lesson</button>
            </div>
        );
    }

    if (gameState === 'menu') {
        return (
            <div className="ui-container menu">
                <h2>Select a Song</h2>
                <div className="song-selector">
                    <button onClick={handlePrevSong}>&lt;</button>
                    <div className="song-info">
                        <h3>{currentSong.title}</h3>
                        <p>Difficulty: {"⭐".repeat(currentSong.difficulty)}</p>
                        <p>Duration: {currentSong.duration}</p>
                    </div>
                    <button onClick={handleNextSong}>&gt;</button>
                </div>
                <button className="start-btn" onClick={handleStartGame}>Start Playing</button>
            </div>
        );
    }

    if (gameState === 'success') {
        return (
            <div className="ui-container success">
                <h1>SMOOCH! 😘</h1>
                <h2>Score: {score}</h2>
                <button onClick={() => setGameState('menu')}>Play Again</button>
            </div>
        );
    }

    return (
        <div className="ui-container hud">
            <div className="score">Score: {score}</div>
            {gameState === 'punishment' && (
                <div className="punishment-popup">
                    <h1>WRONG KEY!</h1>
                </div>
            )}
        </div>
    );
};
