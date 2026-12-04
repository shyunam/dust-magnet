import { Link } from "react-router-dom";

export default function Navigation() {
    return (
        <nav className="navigation">
            <Link to="/">Home</Link>
            <Link to="/2d">2D Visualization</Link>
            <Link to="/2.5d">2.5D Visualization</Link>
        </nav>
    );
}