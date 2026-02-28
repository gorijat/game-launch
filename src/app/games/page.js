'use client';
import { useContext } from 'react';
import { GameContext } from '@/context/GameContext';

const fakeGames = [
  { id: 1, name: 'Snake', image: 'https://picsum.photos/200/300?1' },
  { id: 2, name: 'Space Adventure', image: 'https://picsum.photos/200/300?2' },
  { id: 3, name: 'Jungle Run', image: 'https://picsum.photos/200/300?3' },
  { id: 4, name: 'Ocean Quest', image: 'https://picsum.photos/200/300?4' },
  { id: 5, name: 'Desert Treasure', image: 'https://picsum.photos/200/300?5' },
  { id: 6, name: 'Sky Heroes', image: 'https://picsum.photos/200/300?6' },
];

export default function GamesPage() { // This is the main page for the game lobby where users can see available games and select one to play
  const { setSelectedGame } = useContext(GameContext); // Use the GameContext to get the setSelectedGame function, which allows us to update the selected game in the global state

  const selectGame = (game) => { // This function is called when a user clicks on a game in the lobby. It takes the selected game as an argument and updates the global state with the selected game using the setSelectedGame function from the context.
    setSelectedGame(game); // Update the selected game in the global state
  };

  return (
    <main className="min-h-screen p-10">
      <h1 className="text-4xl font-bold mb-8">Game Lobby</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {fakeGames.map((game) => (
          <div
            key={game.id}
            className="border rounded-xl p-3 cursor-pointer hover:scale-105 transition"
            onClick={() => selectGame(game)} // When a game is clicked, call the selectGame function with the selected game as an argument to update the global state
          >
            <img
              src={game.image}
              alt={game.name}
              className="rounded-lg mb-3"
            />
            <h2 className="text-xl font-semibold">{game.name}</h2>
          </div>
        ))}
      </div>
    </main>
  );
}