/**
 * Bridge-page HTML rendered to the user's system browser. Two flows
 * share these helpers depending on provider:
 *
 *  - Google: server-driven raw OAuth (`createAuthUri` → HTTP 302 →
 *    provider → 302 back to `signInWithIdp`). The user's browser only
 *    sees a terminal state — "Signed in" or "Sign-in failed".
 *
 *  - GitHub: client-driven popup bridge — the page initialises Firebase
 *    JS SDK and calls `signInWithPopup` (gated behind a button click so
 *    popup-blockers can't fire). Used because GitHub OAuth Apps only
 *    permit a single Authorization Callback URL (reserved for web
 *    sign-in), so the loopback raw-OAuth flow can't be used.
 */

import type { FirebaseProjectConfig } from './config'
import type { SupportedProvider } from './intercept'

const FIREBASE_SDK_VERSION = '10.14.1'

const PROVIDER_LABEL: Record<SupportedProvider, string> = {
  'google.com': 'Google',
  'github.com': 'GitHub'
}

const PROVIDER_ICON: Record<SupportedProvider, string> = {
  'google.com': `<svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
    <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.71v2.26h2.92a8.78 8.78 0 0 0 2.68-6.6z"/>
    <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.95v2.33A9 9 0 0 0 9 18z"/>
    <path fill="#FBBC05" d="M3.97 10.72A5.41 5.41 0 0 1 3.69 9c0-.6.1-1.18.28-1.72V4.95H.95A9 9 0 0 0 0 9c0 1.45.35 2.83.95 4.05l3.02-2.33z"/>
    <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A9 9 0 0 0 9 0a9 9 0 0 0-8.05 4.95L3.97 7.28C4.68 5.16 6.66 3.58 9 3.58z"/>
  </svg>`,
  'github.com': `<svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
    <path fill="currentColor" d="M9 0a9 9 0 0 0-2.85 17.54c.45.08.62-.2.62-.43v-1.5c-2.5.55-3.03-1.21-3.03-1.21-.41-1.04-1-1.32-1-1.32-.82-.56.06-.55.06-.55.9.06 1.38.93 1.38.93.8 1.38 2.11.98 2.62.75.08-.59.32-.99.57-1.22-1.99-.23-4.09-1-4.09-4.43 0-.98.35-1.78.93-2.41-.09-.23-.4-1.14.09-2.37 0 0 .75-.24 2.48.92a8.5 8.5 0 0 1 4.5 0c1.72-1.16 2.48-.92 2.48-.92.49 1.23.18 2.14.09 2.37.58.63.93 1.43.93 2.41 0 3.44-2.1 4.2-4.1 4.42.33.28.62.83.62 1.67v2.47c0 .24.16.52.62.43A9 9 0 0 0 9 0z"/>
  </svg>`
}

const COMFY_MARK = `<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAIAAAAlC+aJAAAESUlEQVR4nN2aTWwbVRDHZ+a9/fRng8StEuKCEBcOCMEFcSo3rtzhwI0jRw5AAwJVICEKFCEECeFbKhBFIFlOSyltE7WJBJVoRVsKGJHWbWInjh179w1au0oV+WvXXtd+/LSyLHttz39n3sy8WePdDx0AnSHQHALNIdAcAs2RXd9BhImCOZoA5fkwOTCTEIDhBSDamcSE+IAVC9OolSvsqXYNbQIQlec7GffJw8/ZmUTghzHqQGDPtzPJS/mV/EuzwjTaA6mXB5zsmAWwYmkbW2sbpw9/i007ONIaaB3jEsDNR99TuRc+2vznppVx2VcRs9DuMQ7Y9519qZNvfH311Hl3Kt0tqUxoHVC+sjPJ33Pnzn74g5NN9kiJkyiAFRu2Wfrr2rGDc8KQHQJ/wgVgELeQf3G2cr0kLYO7lLAJFaB838q4Z9757urP54M83mnhhlvEvWFg7vPV0UHVXLhhQn84AQwoybDsTnl5CDiouOt//Bsm9IcQwIxS7JQqhYsXkCj2srV8ZGG7WLJSbt/gGVAAMxuWUbhYOPrsm4ZrsYrTCcxMUphJJ6T1g68BJDRcK3YBARy4AkIjh/F464CxQqA5BJpDoDkEmkOgOXKwj91qsBBRYLzleC/9s9wgAphZWiYSsu/Xt2rBk7g1IN7a/ZoJO/5KLC1z7dcrjWrd3pd67PmnzKQTbPbi37gxCXHqraPlwg0yZeS5UEeUr9yp9OpM7qdDX9nZ5BOvPHPPow806vWgg48RbE5G7NTSx/Mbf17rXe9lROtTK7O549OfunelD0w/vf/h+zavr5OgOJcBgvKUnXYvLJ758bXPDdvqvaGR0ayfyZ14/QtA3P/I/fc+/mCluBH0vbHvJ12rUiwdm54jKVBg73VMkaw//upnZsJGRFbK26kjjWBggUBSLB6cK/9dNGyzbxaiaNYnHUBs+XQU1qtgKJg8+8H3l/MrdjYZpqmmSNYHs7HYU+aeUUriyolflt6btzKh9pN9BChfOXfKelYsLWNrbX3x5VmgCFmNeg3GsqnVYazn8AcHpkQJ/V065xBW7EylVj9pWp9yB7A+uIah+yz2g587/fY3l/OrzlQq0q2JTgKUko65MpNbend+4MjxG17I8sxKGa51KXdu+f0FqzXQj0KbAGYyZPXm5vKRBWmbuzknPOwrM+2ePPTlbwvLdrrzSHnP+QBEtH2jRCLIa1EvVdcQCmZ6zfEVRAcRqxuVcqFYryT6CmjRrFliAFd3raNDJhySQpqGNI2QAnjQixVzI3Abvg2MEgLNIdAcAs0h0BwCzSHQHALNIdAcAs2Rg390t5vv+PqkC0BAEcwVO+2Mm/NGnPDZqM9ere7VGu33+dhXwqqH7OGGBwf432hrumhnE9Bt40e4U95uVHdintjF5QFE9Gr1cqHa4xwSYiRToxjvUkph9Dhh1F10HHcp75SJ//M6QKA5BJpD4zZgWP4DRQdAS48eMokAAAAASUVORK5CYII=" width="56" height="56" alt="CfUImium" style="display:block;border-radius:12px" />`

const CHECK_ICON = `<svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true">
  <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M7 12.5l3.2 3.2 6.8-6.8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`

const ERROR_ICON = `<svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true">
  <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M9 9l6 6M15 9l-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
</svg>`

const STYLES = `
:root {
  color-scheme: light dark;
  --bg: #f5f5f7;
  --surface: #ffffff;
  --text: #111;
  --muted: #6b6b73;
  --border: #e6e6ea;
  --success: #16a34a;
  --error: #c1272d;
  --error-bg: #fdecec;
  --shadow: 0 1px 2px rgba(0,0,0,0.04), 0 8px 32px rgba(0,0,0,0.06);
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0e0e10;
    --surface: #18181b;
    --text: #ededf0;
    --muted: #9b9ba3;
    --border: #2a2a2f;
    --success: #4ade80;
    --error: #ff6b6b;
    --error-bg: #2b1414;
    --shadow: 0 1px 2px rgba(0,0,0,0.3), 0 8px 32px rgba(0,0,0,0.4);
  }
}
* { box-sizing: border-box; }
body {
  font-family: -apple-system, BlinkMacSystemFont, Inter, system-ui, sans-serif;
  background: var(--bg);
  color: var(--text);
  margin: 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  -webkit-font-smoothing: antialiased;
}
.card {
  width: 100%;
  max-width: 420px;
  padding: 36px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  box-shadow: var(--shadow);
  text-align: center;
}
.brand { display: flex; justify-content: center; margin-bottom: 24px; }
.status-icon { margin: 0 auto 20px; }
.status-icon.success { color: var(--success); }
.status-icon.error { color: var(--error); }
h1 {
  font-size: 22px;
  font-weight: 600;
  margin: 0 0 10px;
  letter-spacing: -0.2px;
}
p { color: var(--muted); margin: 0; line-height: 1.55; font-size: 14px; }
.hint {
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid var(--border);
  font-size: 12px;
  color: var(--muted);
  line-height: 1.5;
}
.error-block {
  margin-top: 18px;
  padding: 12px 14px;
  background: var(--error-bg);
  color: var(--error);
  border-radius: 8px;
  font-size: 13px;
  text-align: left;
  word-break: break-word;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  margin-top: 24px;
  padding: 12px 20px;
  background: var(--text);
  color: var(--surface);
  border: 0;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  transition: background 120ms ease, transform 80ms ease;
}
.btn:hover { filter: brightness(1.1); }
.btn:active { transform: scale(0.99); }
.btn:focus-visible { outline: 2px solid #3b82f6; outline-offset: 2px; }
.btn[disabled] { opacity: 0.65; cursor: not-allowed; }
.btn-spinner {
  width: 14px; height: 14px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}
.hint {
  margin-top: 22px;
  padding-top: 18px;
  border-top: 1px solid var(--border);
  font-size: 12px;
  color: var(--muted);
  line-height: 1.5;
}
@keyframes spin { to { transform: rotate(360deg); } }
`

function escapeHtml(s: string): string {
  return s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function shell(title: string, body: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(title)}</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <style>${STYLES}</style>
</head>
<body>
  <div class="card">
    <div class="brand">${COMFY_MARK}</div>
    ${body}
  </div>
</body>
</html>`
}

/**
 * Terminal success page shown when the OAuth callback completes and
 * the user has been injected into the Desktop view. Renders a
 * countdown synchronised with the server-side `POST_SIGNIN_HOLD_MS`
 * delay so the page doesn't disappear out from under the user the
 * instant Google completes — focus only shifts after the counter
 * reaches zero.
 */
export function renderDoneHtml(): string {
  return shell(
    "You're signed in — CfUImium",
    `<div class="status-icon success">${CHECK_ICON}</div>
    <h1>You're signed in</h1>
    <p id="countdown">Returning to CfUImium in 3…</p>
    <div class="hint">You can close this tab when you're back in the app.</div>
    <script>
      (function(){
        var n = 3;
        var el = document.getElementById('countdown');
        function tick(){
          n -= 1;
          if (n <= 0) {
            el.textContent = 'Returning to CfUImium…';
            // Best-effort tab close. Browsers block window.close on tabs
            // that weren't opened by window.open() — but Chrome / Safari
            // increasingly allow it when the tab originated from an
            // external-app deep link (shell.openExternal). If blocked,
            // the user just keeps seeing this page until they close it.
            setTimeout(function(){ try { window.close() } catch (_) {} }, 250);
            return;
          }
          el.textContent = 'Returning to CfUImium in ' + n + '…';
          setTimeout(tick, 1000);
        }
        setTimeout(tick, 1000);
      })();
    </script>`
  )
}

/**
 * Terminal error page for IdP-denied or Firebase-exchange failures.
 * The user can retry by returning to CfUImium and clicking
 * Sign in again.
 */
export function renderErrorHtml(message: string): string {
  return shell(
    'Sign-in failed — CfUImium',
    `<div class="status-icon error">${ERROR_ICON}</div>
    <h1>Sign-in failed</h1>
    <p>We weren't able to complete sign-in. Return to CfUImium and click Sign in again to retry.</p>
    <div class="error-block">${escapeHtml(message)}</div>`
  )
}

/**
 * Provider-bridge page used for IdPs that can't use the raw OAuth
 * loopback flow (today: GitHub — its OAuth Apps allow only a single
 * Authorization Callback URL, reserved for web). The page initialises
 * Firebase JS SDK and runs `signInWithPopup` from a user gesture (the
 * "Continue with X" button — gated so popup-blockers don't fire).
 * Auto-attempt on load handles browsers that allow external-app-opened
 * tabs to popup once without explicit interaction.
 *
 * On success the page POSTs `auth.currentUser.toJSON()` to `/callback`
 * — same payload shape the IndexedDB injection script expects.
 */
export function renderPopupBridgeHtml(
  firebaseConfig: FirebaseProjectConfig,
  providerId: SupportedProvider
): string {
  const configJson = JSON.stringify(firebaseConfig)
  const providerJson = JSON.stringify(providerId)
  const providerLabelJson = JSON.stringify(PROVIDER_LABEL[providerId])
  const providerIconJson = JSON.stringify(PROVIDER_ICON[providerId])
  const sdkBase = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}`

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Sign in to CfUImium</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <style>${STYLES}</style>
</head>
<body>
  <div class="card">
    <div class="brand">${COMFY_MARK}</div>
    <div id="content"></div>
  </div>
  <script type="module">
    import { initializeApp } from '${sdkBase}/firebase-app.js'
    import {
      getAuth,
      GoogleAuthProvider,
      GithubAuthProvider,
      signInWithPopup,
      getRedirectResult,
    } from '${sdkBase}/firebase-auth.js'

    const firebaseConfig = ${configJson}
    const providerId = ${providerJson}
    const providerLabel = ${providerLabelJson}
    const providerIcon = ${providerIconJson}

    const contentEl = document.getElementById('content')

    function escapeHtml(s) {
      return String(s)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;')
    }

    function renderIdle(errorMessage) {
      const err = errorMessage ? '<div class="error-block">' + escapeHtml(errorMessage) + '</div>' : ''
      contentEl.innerHTML = \`
        <h1>\${errorMessage ? 'Try sign-in again' : 'Sign in to continue'}</h1>
        <p>Your browser keeps the passkeys, saved passwords, and provider sessions that the embedded popup can't.</p>
        <button class="btn" id="signinBtn" type="button">
          \${providerIcon}
          <span>Continue with \${providerLabel}</span>
        </button>
        \${err}
        <div class="hint">You'll be returned to CfUImium automatically once sign-in completes.</div>
      \`
      document.getElementById('signinBtn').addEventListener('click', onClick)
    }

    function renderWorking() {
      contentEl.innerHTML = \`
        <h1>Finish in the popup</h1>
        <p>Complete sign-in with \${providerLabel} in the window that just opened.</p>
        <button class="btn" type="button" disabled>
          <span class="btn-spinner"></span>
          <span>Waiting for \${providerLabel}...</span>
        </button>
      \`
    }

    function renderDone() {
      contentEl.innerHTML = \`
        <div class="status-icon success">${CHECK_ICON}</div>
        <h1>You're signed in</h1>
        <p id="countdown">Returning to CfUImium in 3…</p>
        <div class="hint">You can close this tab when you're back in the app.</div>
      \`
      var n = 3
      var el = document.getElementById('countdown')
      function tick(){
        n -= 1
        if (n <= 0) {
          el.textContent = 'Returning to CfUImium…'
          setTimeout(function(){ try { window.close() } catch (_) {} }, 250)
          return
        }
        el.textContent = 'Returning to CfUImium in ' + n + '…'
        setTimeout(tick, 1000)
      }
      setTimeout(tick, 1000)
    }

    function buildProvider() {
      if (providerId === 'github.com') {
        const p = new GithubAuthProvider()
        p.addScope('read:user')
        p.addScope('user:email')
        return p
      }
      const p = new GoogleAuthProvider()
      p.addScope('profile')
      p.addScope('email')
      return p
    }

    let auth
    try {
      const app = initializeApp(firebaseConfig)
      auth = getAuth(app)
    } catch (err) {
      contentEl.innerHTML = '<h1>Sign-in unavailable</h1><p>The Firebase SDK failed to load. Please reopen sign-in from CfUImium.</p>'
      throw err
    }

    async function runSignIn() {
      const result = await signInWithPopup(auth, buildProvider())
      if (!result || !result.user) throw new Error('Sign-in completed without a user')
      const resp = await fetch('/callback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user: result.user.toJSON() }),
      })
      if (!resp.ok) throw new Error('Callback responded ' + resp.status)
    }

    async function onClick() {
      renderWorking()
      try {
        await runSignIn()
        renderDone()
      } catch (err) {
        renderIdle((err && err.message) || String(err))
      }
    }

    async function postUserAndFinish(user) {
      const resp = await fetch('/callback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user: user.toJSON() }),
      })
      if (!resp.ok) throw new Error('Callback responded ' + resp.status)
    }

    // Auto-attempt on load: a tab opened by shell.openExternal often
    // has transient activation in Chrome and allows one popup. Falls
    // back to the manual button when the browser blocks it. We also
    // handle Firebase's internal popup-to-redirect fallback by first
    // checking for a redirect result — when the URL has code+state
    // from an in-flight Firebase redirect, getRedirectResult resolves
    // with the user even though we never explicitly called signInWithRedirect.
    async function autoAttempt() {
      renderWorking()
      try {
        const redirectResult = await getRedirectResult(auth)
        if (redirectResult && redirectResult.user) {
          await postUserAndFinish(redirectResult.user)
          renderDone()
          return
        }
        await runSignIn()
        renderDone()
      } catch (err) {
        const code = err && err.code
        if (code === 'auth/popup-blocked' || code === 'auth/cancelled-popup-request') {
          renderIdle(null)
        } else {
          renderIdle((err && err.message) || String(err))
        }
      }
    }

    autoAttempt()
  </script>
</body>
</html>`
}
