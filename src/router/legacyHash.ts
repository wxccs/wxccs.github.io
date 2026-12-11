export function resolveLegacyHash(hash: string, base: string): string | null {
  if (!hash.startsWith('#/')) {
    return null
  }

  const routePath = hash.slice(1)
  const basePath = base.replace(/\/+$/, '')
  return `${basePath}${routePath}`
}
