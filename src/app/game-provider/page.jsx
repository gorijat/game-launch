'use client';
export default function ProviderGame() {
    return (
      <div style={{
        height: "100vh",
        background: "black",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        fontSize: "28px"
      }}>
        <h1>🎰 SNAKE PROVIDER</h1>
        <p>Game session active...</p>
  
        <iframe
          src="https://www.onlinegames.io/games/2021/unity/snake/index.html"
          width="800"
          height="600"
        />
      </div>
    );
  }