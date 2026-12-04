export default function Magnet({
    magnet,
    containerRef,
    onMove,
    onDragChange,
    onMagnitudeChange,
}) {
    function handlePointerDown(event) {
        event.preventDefault();

        // Capture pointer so dragging continues even if cursor moves outside magnet
        event.currentTarget.setPointerCapture(
            event.pointerId
        );

        onDragChange(true);
    }

    function handlePointerMove(event) {
        if (!event.currentTarget.hasPointerCapture(
            event.pointerId
        )) {
            return;
        }

        const container = containerRef.current;

        if (!container) return;

        // get size of element and its position relative to the viewport
        const rect = container.getBoundingClientRect();

        // Convert screen coordinates to normalize coordinates relative to visualization (regardless of viewpoint's pixel size)
        // (where clientX = horizontal coordinate of pointer relative to viewpoint)
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        // Keep magnet inside visualization
        const clampedX = Math.max(
            0.05,
            Math.min(0.95, x)
        ); 

        const clampedY = Math.max(
            0.05,
            Math.min(0.95, y)
        );

        onMove(magnet.id, clampedX, clampedY);
    }

    function handlePointerUp(event) {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }

        onDragChange(false);
    }

    function handlePointerCancel() {
        onDragChange(false);
    }

    return (
        <>
            <button
                type="button"
                className="magnet"
                style={{
                    left: `${magnet.x * 100}%`,
                    top: `${magnet.y * 100}%`
                }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerCancel}
                aria-label={`Drag magnet: ${magnet.label}`}
            >
                <span className="magnet-symbol"></span>
                <span className="magnet-label">{magnet.label}</span>
                {/*<span className="magnet-attribute">{magnet.attribute}</span>*/}
                <input
                    type="range"
                    min="0"
                    max="20"
                    value={magnet.magnitude}
                    onChange={(event) => {
                        onMagnitudeChange(magnet.id, Number(event.target.value));
                    }}
                    onPointerDown={(event) => {
                        // prevent slider from starting a magnet drag
                        event.stopPropagation();
                    }}
                    style={{accentColor:'#6A6A6A', width:'80px'}}
                />
            </button>
        </>
    );
}