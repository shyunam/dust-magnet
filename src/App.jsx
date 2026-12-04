import { useMemo, useRef, useState } from "react";
import DustCanvas from "./components/DustCanvas";
import sampleData from "./data/sampleDataBase";
import { generateDataset } from "./data/generateDataset";

import "./styles/app.css";
import Magnet from "./components/Magnet";
import { calculateAttributeRanges } from "./simulation/dataUtils";

function App() {
  const visualizationRef = useRef(null); 

  const [particles] = useState(() => {
    // ?n=5000 loads a synthetic dataset of that size; otherwise use the sample data
    const count = Number(new URLSearchParams(window.location.search).get("n")) || 0;
    const data = count > 0 ? generateDataset(count) : sampleData;

    return data.map((particle, index) => {
      // start dust in a small disc around the center (golden-angle spiral, deterministic)
      const radius = 0.05 * Math.sqrt((index + 0.5) / data.length);
      const angle = index * 2.39996;

      return {
        ...particle,
        x: 0.5 + radius * Math.cos(angle),
        y: 0.5 + radius * Math.sin(angle),
      };
    });
  });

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

  // only recompute when the set of attributes changes, not on every magnet move
  const attributeKey = magnets.map(magnet => magnet.attribute).join(",");

  const attributeRanges = useMemo(
    () => calculateAttributeRanges(particles, attributeKey.split(",")),
    [particles, attributeKey]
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
        <p>v1 (Yi et al.)</p>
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
