import React from "react";
import PlayerList from "./PlayerList";

function App() {
  return (
    <div
      className="App"
      style={{ backgroundColor: "#f5f5f5", minHeight: "100vh" }}
    >
      <h1 style={{ textAlign: "center", padding: "20px" }}>
        {" "}
        ⚽ FIFA Player Cards
      </h1>
      <PlayerList />
    </div>
  );
}

export default App;
