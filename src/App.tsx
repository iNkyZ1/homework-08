import React from "react";
import Demo from "./Demo";

const App: React.FC = () => {
  return (
    <div style={{ padding: "16px", fontFamily: "sans-serif" }}>
      <h1>Пример хука useLocalStorage</h1>
      <Demo />
    </div>
  );
};

export default App;
