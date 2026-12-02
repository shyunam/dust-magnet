import { useRef, useState } from "react";
import DustCanvas from "./components/DustCanvas";
import sampleData from "./data/sampleDataBase";

import "./styles/app.css";
import Magnet from "./components/Magnet";
import { calculateAttributeRanges } from "./simulation/dataUtils";

function App() {
  const visualizationRef = useRef(null); 

  const [particles] = useState(() => 
    sampleData.map((particle, index) => ({
      ...particle,

      // start dust at center
      x: 0.5,
      y: 0.5,
    }))
  );

  const [isDraggingMagnet, setIsDraggingMagnet] = useState(false);

  // TODO: replace temporary magnets
  const [magnets, setMagnets] = useState([
    {
      id: "protein",
      label: "Protein",
      attribute: "protein",
      x: 0.25,
      y: 0.3,
      magnitude: 10,
      threshold: 0,
    },
    {
      id: "sugar",
      label: "Sugar",
      attribute: "sugar",
      x: 0.75,
      y: 0.3,
      magnitude: 10,
      threshold: 0,
    },
    {
      id: "fat",
      label: "Fat",
      attribute: "fat",
      x: 0.5,
      y: 0.75,
      magnitude: 10,
      threshold: 0,
    }
  ]);

  const attributeRanges = calculateAttributeRanges(
    particles,
    magnets.map(magnet => magnet.attribute)
  );

  function handleMagnetMove(id, x, y) {
    setMagnets((previousMagnets) =>
      previousMagnets.map((magnet) =>
        magnet.id === id ? {...magnet, x, y} : magnet
      )
    );
  }

  function handleMagnitudeChange(id, magnitude) {
    setMagnets((previousMagnets) => 
      previousMagnets.map((magnet) => 
        magnet.id === id ? {...magnet, magnitude} : magnet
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
        <DustCanvas
          particles={particles}
          magnets={magnets}
          attributeRanges={attributeRanges}
          isDraggingMagnet={isDraggingMagnet}
        />
        <div className="magnet-layer">
          {magnets.map((magnet) => (
            <Magnet
              key={magnet.id}
              magnet={magnet}
              containerRef={visualizationRef}
              onMove={handleMagnetMove}
              onDragChange={setIsDraggingMagnet}
              onMagnitudeChange={handleMagnitudeChange}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

export default App
