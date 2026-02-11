export function getVisibleNodes(nodesArray, viewport) {
  const { x, y, width, height } = viewport;
  const margin = 200; // pre-render margin

  return nodesArray.filter((n) => {
    return (
      n.x > x - margin &&
      n.x < x + width + margin &&
      n.y > y - margin &&
      n.y < y + height + margin
    );
  });
}
