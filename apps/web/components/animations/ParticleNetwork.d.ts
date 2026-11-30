type ParticleNetworkProps = {
    /** Particles per 100,000 px² of area (scales with container size) */
    density?: number;
    maxParticles?: number;
    speed?: number;
    connectionDistance?: number;
    /** How far the mouse influences particles */
    mouseRadius?: number;
    /** "attract" pulls particles to the cursor, "repel" pushes them away */
    interaction?: "attract" | "repel";
};
export default function ParticleNetwork({ density, maxParticles, speed, connectionDistance, mouseRadius, interaction, }: ParticleNetworkProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=ParticleNetwork.d.ts.map