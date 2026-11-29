import type { WebContents } from 'electron'
import * as i18n from './i18n'
import { BRAND_YELLOW, type SplashTheme, SPLASH_DARK } from './theme'

const COMFY_LOGO_PATH = 'M0 12h4v4h-4zM4 12h4v4h-4zM8 12h4v4h-4zM12 12h4v4h-4zM0 16h4v4h-4zM0 20h4v4h-4zM0 24h4v4h-4zM0 28h4v4h-4zM4 28h4v4h-4zM8 28h4v4h-4zM12 28h4v4h-4zM24 12h4v4h-4zM28 12h4v4h-4zM24 16h4v4h-4zM20 20h4v4h-4zM24 20h4v4h-4zM28 20h4v4h-4zM24 24h4v4h-4zM24 28h4v4h-4zM36 12h4v4h-4zM48 12h4v4h-4zM36 16h4v4h-4zM48 16h4v4h-4zM36 20h4v4h-4zM48 20h4v4h-4zM36 24h4v4h-4zM48 24h4v4h-4zM36 28h4v4h-4zM40 28h4v4h-4zM44 28h4v4h-4zM48 28h4v4h-4zM56 12h4v4h-4zM60 12h4v4h-4zM64 12h4v4h-4zM60 16h4v4h-4zM60 20h4v4h-4zM60 24h4v4h-4zM56 28h4v4h-4zM60 28h4v4h-4zM64 28h4v4h-4zM72 20h4v4h-4zM76 20h4v4h-4zM80 20h4v4h-4zM84 20h4v4h-4zM88 20h4v4h-4zM72 24h4v4h-4zM80 24h4v4h-4zM88 24h4v4h-4zM72 28h4v4h-4zM80 28h4v4h-4zM88 28h4v4h-4zM96 12h4v4h-4zM96 20h4v4h-4zM96 24h4v4h-4zM96 28h4v4h-4zM104 20h4v4h-4zM112 20h4v4h-4zM104 24h4v4h-4zM112 24h4v4h-4zM104 28h4v4h-4zM108 28h4v4h-4zM112 28h4v4h-4zM120 20h4v4h-4zM124 20h4v4h-4zM128 20h4v4h-4zM132 20h4v4h-4zM136 20h4v4h-4zM120 24h4v4h-4zM128 24h4v4h-4zM136 24h4v4h-4zM120 28h4v4h-4zM128 28h4v4h-4zM136 28h4v4h-4z'

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/**
 * Render the animated brand splash into the given WebContents. Used both for
 * the model-folder restart and to mask a stale/dead page while ComfyUI
 * reloads (e.g. relaunching into an existing window after a crash). Must
 * target the ComfyUI WebContentsView's webContents, NOT the parent
 * BrowserWindow's (empty and covered by child views, so the splash is invisible there).
 *
 * `copy` overrides the default model-folder relaunch wording; pass it when
 * the splash is shown for a plain launch so the user doesn't see the
 * "new model folders" message.
 */
export async function showSplashPage(
  webContents: WebContents,
  theme: SplashTheme = SPLASH_DARK,
  copy?: { title: string; desc: string; countdownSeconds?: number }
): Promise<void> {
  const title = escapeHtml(copy?.title ?? i18n.t('launch.modelFolderRelaunchTitle'))
  const desc = escapeHtml(copy?.desc ?? i18n.t('launch.modelFolderRelaunchDesc'))
  const { bg, fg } = theme
  const mutedFg = theme.isDark ? '#888' : '#666'
  // Optional countdown (used by the update splash so the user can read what's
  // about to happen before the app quits to install). The template is fetched
  // with the `{seconds}` placeholder UNresolved so the inline script can tick it
  // down in the renderer; the "starting now" line shows when it reaches zero.
  const countdown = copy?.countdownSeconds
  const countdownBlock =
    countdown && countdown > 0
      ? `<p class="countdown" id="cd"></p>
<script>
(function(){
  var n=${Math.floor(countdown)};
  var tmpl=${JSON.stringify(escapeHtml(i18n.t('launch.updateInstallCountdown')))};
  var done=${JSON.stringify(escapeHtml(i18n.t('launch.updateInstallStartingNow')))};
  var el=document.getElementById('cd');
  function render(){el.innerHTML=tmpl.replace('{seconds}','<b>'+n+'</b>');}
  render();
  var id=setInterval(function(){n--;if(n<1){clearInterval(id);el.innerHTML=done;return;}render();},1000);
})();
</script>`
      : ''
  const html = `<!DOCTYPE html>
<html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{background:${bg};color:${fg};font-family:system-ui,-apple-system,sans-serif;
display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;overflow:hidden}
svg{width:min(420px,70vw);height:auto}
.wave-group{animation:splash-rise 4s ease-in-out infinite alternate}
.wave-path{animation:splash-wave 1.2s linear infinite}
@keyframes splash-rise{0%{transform:translateY(280px)}100%{transform:translateY(-80px)}}
@keyframes splash-wave{0%{transform:translateX(0)}100%{transform:translateX(-880px)}}
h2{margin-top:32px;font-size:18px;font-weight:600}
p{margin-top:10px;font-size:14px;color:${mutedFg};line-height:1.5;text-align:center;max-width:400px}
.dots::after{content:'';display:inline-block;width:1.5em;text-align:left;animation:dots 1.5s steps(4,end) infinite}
@keyframes dots{0%{content:''}25%{content:'.'}50%{content:'..'}75%{content:'...'}}
.countdown{margin-top:20px;font-size:15px;color:${mutedFg}}
.countdown b{color:${fg};font-weight:700;font-variant-numeric:tabular-nums}
</style></head><body>
<svg viewBox="0 0 173 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<defs><mask id="m"><path d="${COMFY_LOGO_PATH}" fill="white"/></mask></defs>
<path d="${COMFY_LOGO_PATH}" stroke="${BRAND_YELLOW}" stroke-width="2" fill="none" opacity="0.3"/>
<g mask="url(#m)"><g class="wave-group"><path class="wave-path" d="M0 50Q110 0 220 50T440 50 660 50 880 50 1100 50 1320 50 1540 50 1760 50V400H0Z" fill="${BRAND_YELLOW}"/></g></g>
</svg>
<h2>${title}<span class="dots"></span></h2>
<p>${desc}</p>
${countdownBlock}
</body></html>`
  // Caller attaches a will-navigate blocker beforehand, so we just stop + load the data URL.
  webContents.stop()
  await webContents.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(html)}`)
  // Give the renderer a frame to paint before the caller kills ComfyUI.
  await new Promise((r) => setTimeout(r, 100))
}
