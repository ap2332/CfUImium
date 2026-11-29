/** Public documentation and package downloads can still open in the system browser. */
const hostedServices = [
  'cloud.comfy.org', 'stagingcloud.comfy.org', 'platform.comfy.org', 'platformapi.comfy.org',
  'platform.comfy.com', 'api.comfy.org', 'comfyapi.run', 'comfydeploy.com',
  'posthog.com', 'datadoghq.com', 'browser-intake-datadoghq.com', 'sentry.io',
  'firebaseapp.com', 'identitytoolkit.googleapis.com', 'securetoken.googleapis.com'
]

export function isHostedService(value: string): boolean {
  let url: URL
  try { url = new URL(value) } catch { return false }
  const host = url.hostname.toLowerCase()
  if (host === 'api.comfy.org' && /^\/nodes(?:\/|$)/.test(url.pathname)) return false
  return hostedServices.some(domain => host === domain || host.endsWith('.' + domain))
}

export function openPublicLink(shell: Pick<Electron.Shell, 'openExternal'>, url: string): Promise<void> {
  if (isHostedService(url)) return Promise.resolve()
  return shell.openExternal(url)
}
