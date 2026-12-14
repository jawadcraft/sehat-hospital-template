const base = import.meta.env.BASE_URL;

export function assetUrl(path: string): string {
  if (!path || /^(https?:|data:|blob:)/.test(path)) return path;
  return `${base}${path.replace(/^\//, '')}`;
}
