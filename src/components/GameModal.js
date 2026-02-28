'use client';

import { useContext, useEffect } from 'react';
import { GameContext } from '@/context/GameContext';

export default function GameModal() { // This component is responsible for displaying the game in a modal when a game is selected from the lobby. It uses the GameContext to access the selected game, the visibility of the iframe, and the game URL. It also handles starting the game and closing the modal.
  const {
    selectedGame,
    setSelectedGame,
    isIframeVisible,
    setIsIframeVisible,
    gameUrl,
    gameLoader,
    startGame,
  } = useContext(GameContext);

  // kad izabereš igru -> pokreni "backend"
  useEffect(() => { // This effect runs whenever the selectedGame changes. If a game is selected, it calls the startGame function to simulate starting the game and sets the document body's overflow to 'hidden' to prevent scrolling while the modal is open.
    if (selectedGame) {
      startGame();
      document.body.style.overflow = 'hidden'; // zabrani scroll
    }
  }, [selectedGame]);

  // zatvaranje modala
  const closeModal = () => {
    setIsIframeVisible(false);
    setSelectedGame(null);
    document.body.style.overflow = 'auto';
  };

  // ako nema igre -> ne renderuj ništa
  if (!selectedGame || !isIframeVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center">
      <div className="relative w-[95%] h-[90%] bg-black rounded-xl overflow-hidden">

        {/* top bar */}
        <div className="absolute top-0 left-0 right-0 h-12 bg-neutral-900 flex items-center justify-between px-4 text-white z-10">
          <span className="font-semibold">{selectedGame.name}</span>

          <button
            onClick={closeModal}
            className="bg-red-500 px-3 py-1 rounded-md hover:bg-red-600"
          >
            Close
          </button>
        </div>

        {/* Loader Screen */}
      {gameLoader && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black text-white z-20">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-yellow-400 mb-6"></div>
          <h2 className="text-2xl font-semibold">
            Launching Game Session...
          </h2>
        </div>
      )}

        {/* iframe */}
        <iframe
          src={gameUrl}
          className="w-full h-full pt-12"
          allowFullScreen
        />
      </div>
    </div>
  );
}