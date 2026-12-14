export type PreviewBounds = {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
};

export const clamp = (value: number, low: number, high: number) =>
  Math.min(high, Math.max(low, value));

/** Viewport coordinates keep the body-level preview independent of section bounds. */
export function capabilityPreviewBounds({
  width,
  height,
  viewportWidth,
  viewportHeight,
  viewportTop = 88,
  gutter = 18,
}: {
  width: number;
  height: number;
  viewportWidth: number;
  viewportHeight: number;
  viewportTop?: number;
  gutter?: number;
}): PreviewBounds | null {
  const minX = gutter;
  const maxX = viewportWidth - width - gutter;
  const minY = Math.max(gutter, viewportTop);
  const maxY = viewportHeight - height - gutter;
  return maxX >= minX && maxY >= minY ? { minX, maxX, minY, maxY } : null;
}

export function capabilityPreviewTarget(
  bounds: PreviewBounds,
  size: { width: number; height: number },
  point?: { x: number; y: number },
) {
  return point
    ? {
        x: clamp(point.x + 32, bounds.minX, bounds.maxX),
        y: clamp(point.y - size.height / 2 + 8, bounds.minY, bounds.maxY),
      }
    : {
        x: (bounds.minX + bounds.maxX) / 2,
        y: (bounds.minY + bounds.maxY) / 2,
      };
}
