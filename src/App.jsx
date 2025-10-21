import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter Button</h1>
      <h2>{count}</h2>
      <div style={{ marginTop: "20px" }}>
        <button onClick={() => setCount(count + 1)}>Tambah</button>
        <button onClick={() => setCount(count - 1)} style={{ marginLeft: "10px" }}>
          Kurang
        </button>
        <button onClick={() => setCount(0)} style={{ marginLeft: "10px" }}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;
