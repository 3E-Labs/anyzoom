<p align="center">
  <img src="app/src-tauri/icons/icon.png" width="96" alt="anyzoom icon: the 3E mark inside a camera viewfinder">
</p>

<h1 align="center">anyzoom</h1>

<p align="center">Zoom and pan for any webcam on Windows 11.</p>

<p align="center">
  <a href="#download">Download</a> ·
  <a href="#install">Install</a> ·
  <a href="#using-it">Using it</a> ·
  <a href="#how-it-moves">How it moves</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#build-from-source">Build from source</a>
</p>

<p align="center">
  <a href="https://github.com/3E-Labs/anyzoom/actions/workflows/release.yml"><img src="https://github.com/3E-Labs/anyzoom/actions/workflows/release.yml/badge.svg" alt="Build status"></a>
  <img src="https://img.shields.io/badge/platform-Windows%2011-1F3CFF" alt="Platform: Windows 11">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-1F3CFF" alt="Licence: MIT"></a>
</p>

<p align="center"><sub>An open source tool from <a href="https://github.com/3E-Labs">3E Labs</a></sub></p>

<p align="center">
  <img src="docs/images/triple-e-call.jpg" width="880" alt="Triple E, the 3E Labs mascot, at his desk raising a hand to the webcam on top of his monitor; the monitor shows the anyzoom window">
</p>

---

Many webcams have no zoom at all. anyzoom takes the picture from the camera
you already own, lets you zoom from 1× to 4× and move around inside it, and
offers the result to every other app as a camera called **anyzoom Camera**.
Pick that camera in Meet, Zoom, Teams, Discord or OBS and they get your framed
picture.

No driver, no account, no network. One small app and one Windows camera
component.

<p align="center">
  <img src="docs/images/before-after.jpg" width="880" alt="Left: the whole webcam picture with a blue frame around the part that is sent. Right: the framed part, which is what call apps receive">
</p>

## Download

Go to the [latest release](https://github.com/3E-Labs/anyzoom/releases/latest)
and download the zip from the **Assets** list at the bottom of that page. For
version 0.1.0 it is **`anyzoom-v0.1.0-windows-x64.zip`**. The release also has
`SHA256SUMS`, a text file with the zip's checksum, if you want to check the
download.

### "Windows protected your PC"

This release is not code-signed, so Windows does not know who made it. When
you first open anyzoom or `install.cmd`, Windows may show a blue box that says
**Windows protected your PC**. Click **More info**, then **Run anyway**.

Windows may then ask *"Do you want to allow this app to make changes to your
device?"* That is the installer asking for administrator permission (see
Install below). Click **Yes**. If it asks for an administrator's password
instead, someone who has one on this PC has to type it.

If you would rather not trust a download, build it yourself from this source
(see [Build from source](#build-from-source)).

## Requirements

- **Windows 11.** Windows 10 is not supported: the virtual camera uses a feature Windows 10 does not have.
- **A webcam** that Windows can see.
- **Microsoft WebView2**, the component the anyzoom window is built on. Windows 11 normally has it already. If the anyzoom window does not open, download the *Evergreen Bootstrapper* from [Microsoft's WebView2 page](https://developer.microsoft.com/microsoft-edge/webview2/), run it, then open anyzoom again.

## Install

1. Right-click the downloaded zip, choose **Extract All**, and open the folder that appears. It contains `install.cmd`, `uninstall.cmd` and the program files.
2. Double-click **install.cmd**. Windows asks *"Do you want to allow this app to make changes to your device?"* Click **Yes**. This happens once, to add anyzoom Camera. When the window says *anyzoom is installed*, press Enter to close it.
3. Open **anyzoom** from the Start Menu: press the Windows key and type `anyzoom`.
4. In your call app (Zoom, Google Meet, Microsoft Teams, Discord or OBS), open its camera or video settings and choose **anyzoom Camera**.

### The first run

The first time anyzoom opens, it walks you through three short steps. You can
skip them, and you can open them again from the bottom of the window.

<p align="center">
  <img src="docs/images/setup-1-pick-camera.png" width="640" alt="Setup step 1 of 3, Pick your camera: a camera list and the picture from the camera, with a blue box around the part that is sent">
</p>

<p align="center">
  <img src="docs/images/setup-2-frame-yourself.png" width="640" alt="Setup step 2 of 3, Frame yourself: a zoom slider and the blue box around the part of the picture your call will see">
</p>

<p align="center">
  <img src="docs/images/setup-3-call-app.png" width="640" alt="Setup step 3 of 3, Use it in a call app: three steps to choose anyzoom Camera in your call app">
</p>

<p align="center"><sub>Setup screens drawn from the app's own interface code in a browser, not Windows screenshots. The camera picture is Triple E.</sub></p>

### Remove anyzoom

1. Quit anyzoom: find its icon in the tray, next to the clock (it may be behind the **^** arrow), right-click it and choose **Quit anyzoom**.
2. Paste `C:\Program Files\anyzoom` into the File Explorer address bar, double-click **uninstall.cmd**, and click **Yes** at the administrator prompt.

This removes the program, anyzoom Camera, the Start Menu shortcut and the
Start with Windows setting. Your settings stay in `%APPDATA%\anyzoom`; delete
that folder too if you want them gone. If the `anyzoom` folder is still there
afterwards, restart Windows and delete it.

## Using it

<p align="center">
  <img src="docs/images/window.png" width="760" alt="The anyzoom window: the camera picture with a blue box at 1.80× zoom, the zoom control below it, and a side column with your camera, picture size, keyboard shortcuts and Start with Windows">
</p>

- Use the slider, the + and − buttons, or scroll on the picture, to zoom.
- Drag the blue box to choose which part of the picture your call receives.
  Double-click it to show the whole picture again.
- Keyboard shortcuts work while any app is in front (see [How it moves](#how-it-moves)).
  Click a shortcut in the window to change it. If another program already uses
  those keys, anyzoom says so under the shortcut.
- Zoom and moves glide rather than jump, so a change during a call looks like
  a camera move, not a cut.
- Closing the window keeps anyzoom running in the system tray, so your call
  keeps its picture. Right-click the tray icon and choose **Quit** to stop it.
- **Start with Windows** (off by default) starts anyzoom in the tray so the
  camera is there before your call starts.

## How it moves

<p align="center">
  <img src="docs/images/how-it-moves.gif" width="880" alt="Animation of the anyzoom window driven by hotkeys: Ctrl+Alt+= pressed eight times takes the blue frame from 1.00× to 1.80×, the arrow keys move it up and right and back, Ctrl+Alt+- zooms out to 1.50×, Ctrl+Alt+0 resets. Beside the window, the picture apps receive follows the frame smoothly">
</p>

Every hotkey press moves the view by one fixed step:

| Action | Default keys | Each press |
| --- | --- | --- |
| Zoom in | `Ctrl+Alt+=` | +0.1×, up to 4× |
| Zoom out | `Ctrl+Alt+-` | −0.1×, down to 1× |
| Move left / right | `Ctrl+Alt+Left` / `Ctrl+Alt+Right` | pan −0.1 / +0.1 |
| Move up / down | `Ctrl+Alt+Up` / `Ctrl+Alt+Down` | pan −0.1 / +0.1 |
| Reset | `Ctrl+Alt+0` | back to 1×, centred |

Pan runs from −1 (the frame against the left or top edge of the picture) to
+1 (against the right or bottom edge), with 0 in the middle. At 1× the frame
already covers the whole picture, so moving shows no change until you zoom in.

The blue frame in the window jumps to the new position at once. The picture
apps receive follows it smoothly: each frame it covers part of the remaining
distance, about 63% every 0.12 s, so a run of presses looks like one steady
camera move rather than a series of cuts. Dragging the slider or the frame,
scrolling on the picture and the **Reset** button set the same target and
glide the same way.

<p align="center">
  <img src="docs/images/triple-e-hotkeys.jpg" width="880" alt="Three steps at Triple E's desk, each next to the anyzoom window it produces: Ctrl+Alt+= eight times gives a 1.80× frame; Ctrl+Alt+Right three times slides the frame right; Ctrl+Alt+0 resets to the whole picture">
</p>

<p align="center">
  <img src="docs/images/triple-e-desk.jpg" width="880" alt="Over Triple E's shoulder as he faces his monitor: the anyzoom window fills the screen, the webcam sits on top, and the preview shows his face">
</p>

### Good to know

- **anyzoom Camera only exists while anyzoom is running.** After Quit it
  disappears from other apps' camera lists.
- Your real camera is switched on only while the anyzoom window is showing its
  preview or another app is using anyzoom Camera. About three seconds after
  both stop, anyzoom lets go of it and its light goes off.
- Only one program can use a physical camera at a time. If another app holds
  your webcam directly, anyzoom Camera shows a "camera unavailable" card until
  that app lets go.
- Zoom is digital: it crops and enlarges. With a 1080p webcam and the default
  720p output, zoom up to 1.5× loses no detail.
- **Picture sent to apps** (720p or 1080p) sets the size anyzoom produces.
  anyzoom Camera offers apps both sizes; if an app asks for the other one,
  the picture is rescaled to fit.
- The output is always 16:9. A 4:3 camera is cropped to fill it.
- One Windows account per PC: the file video passes through is private to the
  first account that runs anyzoom. For another account to use it, an
  administrator has to delete `C:\ProgramData\anyzoom` first (uninstalling
  does that).

## What it does not do

- macOS, Linux or Windows 10
- Face tracking, backgrounds, filters, recording
- Driving a camera's own optical or firmware zoom
- Anything with your microphone

## Privacy

anyzoom never connects to the network. It has no telemetry, no account and no
update check. Video goes from your camera to the app you choose, on your PC,
and nowhere else. Settings are stored in `%APPDATA%\anyzoom\settings.json`.

anyzoom only reads video from your camera. It never changes camera settings
or sends vendor-specific commands to the device.

## How it works

anyzoom is two programs that share one file:

```
webcam ──► anyzoom.exe ──► C:\ProgramData\anyzoom\frame.bin ──► anyzoom_vcam.dll ──► Meet, Zoom, OBS…
           (your account)        (memory-mapped)                (Windows camera service)
```

**Reading the camera.** The app opens the webcam with a Media Foundation
source reader. From the modes the camera offers it picks the largest one
that runs at about 30 fps and fits within 1080p, and asks Windows to deliver
it as NV12. It never sends control requests to the camera.

**Framing.** One worker thread takes each frame, finds the largest 16:9 area,
applies the zoom and pan inside it, and scales that area to the output size
with a fixed-point bilinear filter. Zoom and pan changes ease towards their
target with a 0.12 s time constant, so they glide without overshooting.

**Handing frames over.** The scaled NV12 frame is written into
`frame.bin`, a memory-mapped file with a 64-byte header (a magic number, the
size, a sequence counter, and timestamps for the writer and the reader).
The sequence counter is odd while a frame is being written, so the reader can
tell a half-written frame from a whole one and retries. The folder's access
list allows only your account, the camera service (Local Service), SYSTEM and
administrators.

**The camera other apps see.** At startup the app calls
`MFCreateVirtualCamera` to add **anyzoom Camera** for your session; it is
removed again when the app quits. When an app opens it, the Windows camera
service loads `anyzoom_vcam.dll` (registered by `install.cmd` as a COM class)
and asks it for frames. The DLL checks the header before it reads anything:
the magic number, that the size fits the file, the sequence counter, and that
the frame is fresh, under a second old. It delivers frames at a steady 30 fps.
When there is no fresh frame it shows a "starting" or "camera unavailable"
card instead of freezing. Each request it serves also stamps the header, which
is how the app knows a call is using the camera and keeps the webcam open.

**The window.** A Tauri app with a React interface. The preview is the whole
camera picture, shrunk to 640 px wide and sent to the window about 15 times
a second; the blue frame marks the part that is sent. Hotkeys are global
shortcuts registered through Tauri, and **Start with Windows** is an entry in
your account's Run key.

```
crates/anyzoom-core         zoom, crop, scaling, easing, pacing, frame file format, settings (no OS calls, unit-tested)
crates/anyzoom-capture-win  finding and reading webcams (Media Foundation)
crates/anyzoom-vcam-win     the virtual camera: the DLL and the code that registers it for the session
crates/anyzoom-engine       the pipeline thread joining the three
app/                        the Tauri app and its React window
scripts/                    build, package, install, uninstall
```

## Build from source

On Windows, with Rust, Node 20+ and the Visual Studio C++ build tools:

```
cd app && npm ci && npm run build && cd ..
cargo build --release -p anyzoom-vcam-win --lib
cargo build --release -p anyzoom-app --features custom-protocol
```

Copy `target\release\anyzoom.exe` and `target\release\anyzoom_vcam.dll` next to the
files in `scripts\`, add `WebView2Loader.dll` from `target\release\build\webview2-com-sys-*\out\x64\`
(the `webview2-com-sys` crate writes it there), and run `install.cmd`. The MSVC build
links the loader into `anyzoom.exe`, so the DLL is not loaded; it is shipped so the
zip keeps the same layout as the tested one.

On Linux or WSL you can cross-compile with `cargo-xwin`: see
`scripts/build.sh` and `scripts/package.sh`.

Tests: `cargo test -p anyzoom-core` (zoom and crop, scaling, easing, pacing,
the frame file, settings; any platform) and `npm test` in `app/` (the
window's input handling). The Windows-only parts are checked by hand with
[docs/manual-test-checklist.md](docs/manual-test-checklist.md). Every pull
request runs both test suites and a Windows build. A version tag builds the zip
and attaches it to the release, unless that release already has assets: then
the workflow leaves the release as it is.

## Security

anyzoom installs a component that runs inside the Windows camera service.
Please report security problems privately, not in a public issue: see
[SECURITY.md](SECURITY.md).

## Licence

MIT. See [LICENSE](LICENSE). The bundled fonts are under the SIL Open Font
License 1.1; their licence texts are in [licenses/fonts](licenses/fonts):
[Space Grotesk](licenses/fonts/SpaceGrotesk-OFL.txt),
[Geist](licenses/fonts/Geist-OFL.txt) and
[Geist Mono](licenses/fonts/GeistMono-OFL.txt).

## About the pictures

The character in them is Triple E, the 3E Labs mascot. The scenes are
generated images; the key captions on the keyboard scenes were added
afterwards. The setup screens, the anyzoom window on its own, the monitors and
the animation are anyzoom's own interface code drawn in a browser, with a
picture of Triple E from his webcam as the camera feed. These are not
screenshots from Windows. In the animation and in the right half of the before-and-after
image, that picture is cropped with anyzoom's crop rule; in the animation it
also eases with the app's time constant, step by step from the same hotkey
values the code uses.

---

<sub><b>3E Labs</b> is a technology lab in New York. We make open source tools
anyone can use, datasets technical teams can rely on, and custom software for
companies and institutions. <a href="https://github.com/3E-Labs">More from 3E Labs</a>.
3E Labs is the public name of 3E Studios LLC.</sub>
