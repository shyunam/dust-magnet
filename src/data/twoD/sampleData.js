import sampleData from "./sampleDataBase";

// temporary deterministic layout for rendering prototype
const dataWithPositions = sampleData.map((particle, index) => ({
    ...particle,
    x: 0.15 + ((index * 0.37) % 0.7),
    y: 0.15 + ((index * 0.53) % 0.7),
}));

export default dataWithPositions;