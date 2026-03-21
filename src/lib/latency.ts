export function withLatency<T>(fn: () => T, ms: number): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(fn()), Math.max(0, ms));
  });
}
