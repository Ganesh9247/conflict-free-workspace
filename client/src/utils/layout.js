// client/src/utils/layout.js

/**
 * Compute a simple radial layout for a list of nodes.
 * Useful when you create many nodes and want to position them nicely.
 */
export function applyRadialLayout(nodes, centerX = 400, centerY = 300, radius = 200) {
  if (!Array.isArray(nodes) || nodes.length === 0) return nodes;

  const angleStep = (2 * Math.PI) / nodes.length;

  return nodes.map((node, index) => {
    const angle = index * angleStep;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);

    return {
      ...node,
      x,
      y
    };
  });
}

/**
 * Helper to position a single new node near the center with small random offset.
 */
export function getDefaultNodePosition(centerX = 400, centerY = 300, spread = 150) {
  const x = centerX + (Math.random() - 0.5) * spread;
  const y = centerY + (Math.random() - 0.5) * spread;
  return { x, y };
}
