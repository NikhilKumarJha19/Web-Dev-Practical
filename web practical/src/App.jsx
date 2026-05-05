import { useState } from "react";

function App() {
  const [liked, setLiked] = useState(false);

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <button 
        onClick={() => setLiked(!liked)}
        style={{ fontSize: "50px", background: "none", border: "none" }}
      >
        {liked ? "❤️" : "🤍"}
      </button>
    </div>
  );
}

export default App;