import DustCanvas from "./components/DustCanvas";
import "./styles/app.css";
import sampleData from "./data/sampleDataBase";

function App() {
  const data = sampleData.map((particle, index) => ({
    ...particle,

    // normalized index position
    x: 0.15 + ((index * 0.37) % 0.7),
    y: 0.15 + ((index * 0.53) % 0.7),
  }));

  return (
    <div className="app">
      <header className="app-header">
        <h1>Dust and Magnet</h1>
        <p>Multivariate data visualization</p>
      </header>

      <main className="visualization">
        <DustCanvas data={data}/>
      </main>
    </div>
  )
}

export default App
