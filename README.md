# Instagram Reel Downloader

Save a **public** Instagram reel as an MP4 in the best quality Instagram offers. Nothing to install: it runs on free GitHub Actions, or as a short snippet in your own browser.

> [!WARNING]
> **Current status: unreliable.** As of December 2026, Instagram's video servers often answer `HTTP 500` to downloads from cloud servers (GitHub Actions, Cloudflare), and sometimes even to Instagram's own web player. When that happens no method here can fetch the video. Try again later, or try the [browser snippet](#option-2-browser-console-snippet).

## Option 1: GitHub Actions (no install)

1. **Fork** this repository (top right → *Fork*). The workflow runs in your fork, on your own free Actions minutes.
2. In your fork, open the **Actions** tab and enable workflows if GitHub asks.
3. Choose **Download reel** → **Run workflow**, paste the reel link, and click **Run workflow**.
4. After about a minute, open the finished run. Download **reel-video** under *Artifacts*. It's a zip with the MP4 inside, kept for 3 days.

### Optional: sign-in for blocked downloads

If runs fail with a login or access error, you can give the workflow an Instagram session. **Use a spare account**, since automated use can get an account flagged, and keep your fork private if you do this.

- **`IG_SESSIONID`**: in Chrome, open instagram.com while signed in, press Cmd+Option+I / F12, go to *Application → Cookies → https://www.instagram.com* and copy the `sessionid` value.
- or **`IG_COOKIES`**: the full contents of a Netscape-format `cookies.txt` for instagram.com.

Add it in your fork under *Settings → Secrets and variables → Actions → New repository secret*. Secrets are never shown in logs, and the cookie file is deleted at the end of each run.

## Option 2: Browser console snippet

This runs in your own browser, so Instagram treats it as normal browsing.

1. Open the reel on instagram.com.
2. Open DevTools: **Cmd+Option+J** (Mac) or **Ctrl+Shift+J** (Windows/Linux). If Chrome asks, type `allow pasting` and press Enter.
3. Paste the contents of [`browser/console-snippet.js`](browser/console-snippet.js) and press Enter.

Only paste code you have read. This snippet is short, sends nothing anywhere except Instagram, and is easy to check.

## How it works

- The workflow uses [yt-dlp](https://github.com/yt-dlp/yt-dlp) to find the best video and audio streams and [ffmpeg](https://ffmpeg.org/) to merge them into one MP4. If that fails, it falls back to the best single-file format.
- The snippet asks Instagram's web API, from your own signed-in or signed-out session, for the reel's video versions, picks the highest resolution, and saves it.

## Troubleshooting

| Error | Meaning |
| --- | --- |
| `HTTP Error 500` on download | Instagram's video server refused. Usually temporary; try later. |
| `login required` / `empty media response` | The post isn't public, or Instagram wants a sign-in. See the optional sign-in above. |
| `doesn't look like an Instagram reel link` | Use a link like `https://www.instagram.com/reel/ABC123/`. |

## Responsible use

Use this only for content you have the right to download, such as your own reels or for personal offline viewing. Reels belong to their creators: don't re-upload or redistribute them without permission. Downloading may go against [Instagram's Terms of Use](https://help.instagram.com/581066165581870). You are responsible for how you use this tool.

This project is not affiliated with Instagram or Meta.

## License

[MIT](LICENSE)
