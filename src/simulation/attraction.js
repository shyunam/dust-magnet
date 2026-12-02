export function calculateAttraction(particle, magnet, attributeRange) {
    // given particle i, magnet j
    // get dust value (DV or d_ij) corresponding to this magnet's attribute 
    const value = particle[magnet.attribute];

    // ignore magnets whose attribute is unavailable
    if (typeof value !== "number" || !Number.isFinite(value)) {
        return {x:0, y:0};
    }

    const {min, max} = attributeRange;

    const range = max - min;

    // avoid division by zero when all values are equal
    const normalizedValue = range === 0 ? 0.5 : (value - min) / range;

    // normalize magnet magnitude from [0, 20] to [0, 1]
    // TODO: modify hardcoded magnitude max (20)
    const strength = magnet.magnitude / 20;

    // normalize threshold [0, 1]
    const repellentThreshold = magnet.threshold;

    // positive = attraction; negative = repulsion
    const attractionStrength = strength * (normalizedValue - repellentThreshold);

    // direction from particle toward magnet
    const dx = magnet.x - particle.x;
    const dy = magnet.y - particle.y;

    const distance = Math.sqrt(dx * dx + dy * dy);

    // prevent division by zero
    if (distance < 0.0001) {
        return {x:0, y:0};
    }

    return {
        x: (dx / distance) * attractionStrength,
        y: (dy / distance) * attractionStrength
    };

}

export function calculateNetAttraction(particle, magnets, attributeRanges) {
    /**
     * Vector summation step (net force / combined influence of all magnets for particular particle)
     */
    let totalX = 0;
    let totalY = 0;

    magnets.forEach((magnet) => {
        const range = attributeRanges[magnet.attribute];

        if (!range) return;

        const force = calculateAttraction(particle, magnet, range);

        totalX += force.x;
        totalY += force.y;
    });

    return {
        x: totalX,
        y: totalY
    };
}