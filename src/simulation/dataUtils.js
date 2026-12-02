export function calculateAttributeRanges (particles, attributes) {
    /**
     * Calculate min, max for each quantitative attribute (for value normalization later)
     */
    
    const ranges = {};

    attributes.forEach((attribute) => {
        const values = particles
            .map((particle) => particle[attribute])
            .filter((value) => typeof value === "number" && Number.isFinite(value));
        
        if (values.length === 0) return;

        ranges[attribute] = {
            min: Math.min(...values),
            max: Math.max(...values),
        }
    });

    return ranges;
}