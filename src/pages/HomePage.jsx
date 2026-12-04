import { Link } from "react-router-dom";

export default function HomePage() {
    return (
        <main className="home-page">
            <h1>Dust & Magnet</h1>
            <p>Replications of the Dust & Magnet multivariate data visualization.</p>
            <ul>
                <li>
                    <Link to="/2d">2D Dust & Magnet</Link>: Yi et al.
                </li>
                <li>
                    <Link to="/2.5d">2.5D Dust & Magnet</Link>: Vollmer & Döllner
                </li>
            </ul>
        </main>
    );
}
