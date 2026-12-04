export function calculateAttributeRanges (particles, attributes) {
    /**
     * Calculate min, max for each quantitative attribute (for value normalization later)
     */
    
    const ranges = {};

    attributes.forEach((attribute) => {
        let min = Infinity;
        let max = -Infinity;

        // plain loop: spreading large arrays into Math.min/max can overflow the stack
        for (const particle of particles) {
            const value = particle[attribute];

            if (typeof value !== "number" || !Number.isFinite(value)) continue;

            if (value < min) min = value;
            if (value > max) max = value;
        }

        if (min === Infinity) return;

        ranges[attribute] = { min, max };
    });

    return ranges;
}