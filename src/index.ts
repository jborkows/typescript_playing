export type Point = {
  x: number;
  y: number;
};

export function distance(a: Point, b: Point): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}

export function identity<T>(value: T): T {
  return value;
}

if (import.meta.main) {
  const origin: Point = { x: 0, y: 0 };
  const p: Point = { x: 3, y: 4 };
  console.log(`Distance from origin to (${p.x}, ${p.y}) is ${distance(origin, p)}`);
}
