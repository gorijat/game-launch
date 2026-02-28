'use client';
import { createContext, useState } from "react";

export const GameContext = createContext(); // Create a context for the game state

export const GameContextProvider = ({ children }) => { // Create a provider component to wrap around the app and provide the game state
    const [selectedGame, setSelectedGame] = useState(null); // State to hold the currently selected game
    const [isIframeVisible, setIsIframeVisible] = useState(false); // State to control the visibility of the iframe
    const[gameUrl, setGameUrl] = useState(null); // State to hold the URL of the selected game
    const [gameLoader, setGameLoader] = useState(false); // State to control the loading state of the game

    //Ovo glumi backend kasino server
    const startGame = async ()=>{
        if (!selectedGame) return; // If no game is selected, do nothing

        setGameLoader(true); // Set the game loader to true to show the loading state
        setIsIframeVisible(true); // Show the iframe while loading the game

        // Simulate an API call to get the game URL
        setTimeout(()=>{
            //javna html5 igra (provider simulacija)
            setGameUrl("/game-provider"); // Set the game URL to the selected game's URL
            setIsIframeVisible(true); // Show the iframe
                setGameLoader(false); // Set the game loader to false to hide the loading state
        },800)
    };

    const values = {
        selectedGame,
        setSelectedGame,
        isIframeVisible,
        setIsIframeVisible,
        gameUrl,
        gameLoader,
        startGame,
    };

    
    return (
        <GameContext.Provider value={values}> 
        {children}
        </GameContext.Provider>
    );
    }