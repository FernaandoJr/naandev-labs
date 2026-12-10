const counters = new Map<string, number>();
const timings = new Map<string, number[]>();

export function increment(name: string, amount = 1) {
  counters.set(name, (counters.get(name) ?? 0) + amount);
}

export async function timeOperation<T>(
  name: string,
  operation: () => Promise<T>,
): Promise<T> {
  const started = Date.now();
  try {
    return await operation();
  } finally {
    const values = timings.get(name) ?? [];
    values.push(Date.now() - started);
    timings.set(name, values);
  }
}

export function metricsSnapshot() {
  return {
    counters: Object.fromEntries(counters),
    timings: Object.fromEntries(
      [...timings.entries()].map(([name, values]) => [
        name,
        {
          count: values.length,
          averageMs:
            values.reduce((total, value) => total + value, 0) /
            Math.max(values.length, 1),
          lastMs: values.at(-1) ?? 0,
        },
      ]),
    ),
  };
}

export function resetMetrics() {
  counters.clear();
  timings.clear();
}
