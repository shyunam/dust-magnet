// Seeded synthetic cereal dataset for testing the animation at larger sizes.

// mulberry32: small deterministic PRNG returning floats in [0, 1)
function createRandom(seed) {
    let state = seed >>> 0;

    return function random() {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// Box-Muller transform: standard normal sample
function gaussian(random) {
    const u = 1 - random(); // avoid log(0)
    const v = random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

// Cluster centers so magnets produce visible groupings
const ARCHETYPES = [
    { name: "high-protein", protein: 11, sugar: 4, fat: 3 },
    { name: "sugary", protein: 3, sugar: 15, fat: 2 },
    { name: "high-fat", protein: 5, sugar: 7, fat: 8 },
    { name: "balanced", protein: 6, sugar: 8, fat: 4 },
];

const ATTRIBUTE_LIMITS = {
    protein: { max: 15, spread: 1.5 },
    sugar: { max: 20, spread: 2 },
    fat: { max: 10, spread: 1 },
};

export function generateDataset(count, seed = 42) {
    const random = createRandom(seed);
    const data = [];

    for (let i = 0; i < count; i++) {
        const archetype = ARCHETYPES[Math.floor(random() * ARCHETYPES.length)];
        const item = { id: i + 1, name: `Cereal ${i + 1}` };

        for (const [attribute, { max, spread }] of Object.entries(ATTRIBUTE_LIMITS)) {
            const value = archetype[attribute] + gaussian(random) * spread;
            item[attribute] = Math.round(clamp(value, 0, max) * 10) / 10;
        }

        data.push(item);
    }

    return data;
}
