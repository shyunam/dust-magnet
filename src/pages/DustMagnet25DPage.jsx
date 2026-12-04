import Scene25D from "../components/twoPointFiveD/Scene25D";

import "../styles/twoPointFiveD.css";

export default function DustMagnet25DPage() {
    return (
        <main className="two-point-five-d-page">
            <header className="app-header">
                <h1>2.5D Dust & Magnet</h1>
                <p>"2.5D Dust & Magnet Visualization for Large Multivariate Data" (Vollmer et al.)</p>
            </header>
            <div className="scene-container">
                <Scene25D/>
            </div>
        </main>
    );
}