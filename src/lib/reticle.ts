export function signal(name: string, data?: Record<string, unknown>): void {
  if (process.env.NODE_ENV !== 'development') return;
  void import('@reticlehq/react').then(({ reticle }) => reticle.signal(name, data));
}
