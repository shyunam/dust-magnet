import { useRef, useState } from "react";
import DustCanvas from "./components/DustCanvas";
import sampleData from "./data/sampleDataBase";

import "./styles/app.css";
import Magnet from "./components/Magnet";

function App() {
  const visualizationRef = useRef(null); 

  const [particles] = useState(() => 
    sampleData.map((particle, index) => ({
      ...particle,

      // TODO: replace temporary index positions (normalized)
      x: 0.15 + ((index * 0.37) % 0.7),
      y: 0.15 + ((index * 0.53) % 0.7),
    }))
  );

  // TODO: replace temporary magnets
  const [magnets, setMagnets] = useState([
    {
      id: "protein",
      label: "Protein",
      attribute: "protein",
      x: 0.25,
      y: 0.3
    },
    {
      id: "sugar",
      label: "Sugar",
      attribute: "sugar",
      x: 0.75,
      y: 0.3
    },
    {
      id: "fat",
      label: "Fat",
      attribute: "fat",
      x: 0.5,
      y: 0.75,
    }
  ]);

  function handleMagnetMove(id, x, y) {
    setMagnets((previousMagnets) =>
      previousMagnets.map((magnet) =>
        magnet.id === id ? {...magnet, x, y} : magnet
      )
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Dust and Magnet</h1>
        <p>Multivariate data visualization</p>
      </header>

      <section className="visualization" ref={visualizationRef}>
        <DustCanvas particles={particles}/>
        <div className="magnet-layer">
          {magnets.map((magnet) => (
            <Magnet
              key={magnet.id}
              magnet={magnet}
              containerRef={visualizationRef}
              onMove={handleMagnetMove}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

export default App
