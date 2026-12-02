import { useEffect, useRef } from "react"
import { calculateNetAttraction } from "../simulation/attraction";

export default function DustCanvas({
    particles,
    magnets,
    attributeRanges,
    isDraggingMagnet,
}) {
    const canvasRef = useRef(null);

    // Keep simulation data separate from React rendering
    const particlesRef = useRef(
        particles.map((particle) => ({...particle}))
    );

    const magnetsRef = useRef(magnets);
    const rangesRef = useRef(attributeRanges)
    const draggingRef = useRef(isDraggingMagnet);

    // Keep latest props available to the animation loop
    useEffect(() => {
        magnetsRef.current = magnets;
    }, [magnets]);

    useEffect(() => {
        rangesRef.current = attributeRanges;
    }, [attributeRanges]);

    useEffect(() => {
        draggingRef.current = isDraggingMagnet;
    }, [isDraggingMagnet]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");

        // animation attributes =====
        let animationId;
        let previousTime = 0;
        const movementRate = 0.25;

        function resizeCanvas() {
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;

            // High-DPI support
            const dpr = window.devicePixelRatio || 1;

            canvas.width = width * dpr;
            canvas.height = height * dpr;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function updateParticles(deltaTime) {
            if (!draggingRef.current) return;

            const currentMagnets = magnetsRef.current;
            const currentRanges = rangesRef.current;

            particlesRef.current.forEach((particle) => {
                const force = calculateNetAttraction(particle, currentMagnets, currentRanges);
                
                particle.x += force.x * movementRate * deltaTime;
                particle.y += force.y * movementRate * deltaTime;

                // keep particles within visualization
                particle.x = Math.max(0, Math.min(1, particle.x));
                particle.y = Math.max(0, Math.min(1, particle.y));
            });
        }

        function drawParticles() {
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;

            ctx.clearRect(0, 0, width, height);

            particlesRef.current.forEach((particle) => {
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

        function animate(time) {
            if (previousTime === 0) {
                previousTime = time;
            }

            // Convert milliseconds to seconds
            // Limit large time steps after a paused tab.
            const deltaTime = Math.min(
                (time - previousTime) / 1000,
                0.05
            );

            previousTime = time;

            updateParticles(deltaTime);
            drawParticles();

            animationId = requestAnimationFrame(animate);
        }

        resizeCanvas();

        const resizeObserver = new ResizeObserver(resizeCanvas);
        resizeObserver.observe(canvas);

        animationId = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(animationId);
            resizeObserver.disconnect();
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="dust-canvas"
        />
    );
}