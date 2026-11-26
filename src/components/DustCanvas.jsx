import { useEffect, useRef } from "react"

export default function DustCanvas({particles}) {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");

        function draw() {
            // Get CSS dimensions, not canvas pixel dimensions
            const rect = canvas.getBoundingClientRect();

            const width = rect.width;
            const height = rect.height;

            if (!width || !height) return;

            // High-DPI support
            const dpr = window.devicePixelRatio || 1;

            const pixelWidth = Math.round(width * dpr);
            const pixelHeight = Math.round(height * dpr);

            // Only resize when necessary
            if (
                canvas.width !== pixelWidth ||
                canvas.height !== pixelHeight
            ) {
                canvas.width = pixelWidth;
                canvas.height = pixelHeight;
            }

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            // clear canvas
            ctx.clearRect(0, 0, width, height);

            // draw dust particles
            particles.forEach((particle) => {
                const x = particle.x * width;
                const y = particle.y * height;

                ctx.beginPath();
                ctx.arc(x, y, 5, 0, Math.PI * 2);

                ctx.fillStyle = "#64748b";
                ctx.fill();

                ctx.strokeStyle = "#334155";
                ctx.lineWidth = 1;
                ctx.stroke();

                // Draw particle label
                ctx.fillStyle = "#1e293b";
                ctx.font = "12px Arial";
                ctx.textAlign = "left";
                ctx.textBaseline = "middle";

                ctx.fillText(particle.name, x + 10, y);
            });
        }

        // make responsive to window size
        const observer = new ResizeObserver(draw);
        observer.observe(canvas);

        draw();

        return () => observer.disconnect();
    }, [particles]);

    return (
        <canvas
            ref={canvasRef}
            className="dust-canvas"
        />
    );
}