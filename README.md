# SpiroStudio

**Draw a pattern, watch the gears turn, and share the finished design as an animation.**

SpiroStudio is an offline desktop drawing studio for Windows, macOS and Linux. Start with a template, choose a drawing mechanism or borrow colours and symmetry from a photograph. You can edit the design yourself, follow a walkthrough or ask the studio to add a finishing layer.

[Choose a download](#choose-a-download) · [Install](#installation) · [First drawing](#draw-your-first-pattern) · [Features](#feature-guide) · [Export](#export-options) · [Uninstall](#uninstall) · [Troubleshooting](#troubleshooting)

![SpiroStudio Designer showing four coloured layers of a geometric flower, gear settings and a playback slider](docs/screenshots/designer.png)

## Choose a download

Open **Releases** on the distribution page. Under **Assets**, download **one** package for your operating system and processor. If you already have an extracted application folder, go straight to the launch instructions.

| Computer | Package for version 0.1.0 |
| --- | --- |
| Windows on Intel or AMD, 64-bit | `SpiroStudio-0.1.0-Windows-x64.zip` |
| Windows on ARM, 64-bit | `SpiroStudio-0.1.0-Windows-arm64.zip` |
| Mac with Apple silicon (M series) | `SpiroStudio-0.1.0-macOS-arm64.tar.gz` |
| Mac with an Intel processor | `SpiroStudio-0.1.0-macOS-x64.tar.gz` |
| Linux on Intel or AMD, 64-bit | `SpiroStudio-0.1.0-Linux-x64.tar.gz` |
| Linux on ARM, 64-bit | `SpiroStudio-0.1.0-Linux-arm64.tar.gz` |

**Check your processor** in Windows **Settings → System → About → System type**, or **Apple menu → About This Mac**. On Linux, run `uname -m`. Choose **x64** for `x86_64` and **arm64** for `aarch64`.

### Requirements

- A 64-bit computer matching one of the packages above. Use a supported desktop operating system. The Mac bundles specify macOS 13 or later.
- A graphical desktop and at least **1040 × 700** usable screen space. A larger window makes the side controls easier to use.
- Enough space for the archive, extracted application and your designs. Allow about **1 GB** for the download and unpacking, plus room for videos.
- On Linux, a desktop with GTK 3, NSS, ALSA, GBM and Chromium sandbox support. Linux x64 was exercised on Ubuntu 24.04. A minimal server installation needs a graphical desktop and its libraries.
- The application includes its runtime. You can draw, load photos, use Help and export without an account, a development environment or an internet connection.

## Installation

**Build checks.** The desktop smoke tests passed on Linux x64, Windows x64 and an Apple silicon Mac. All six architectures were packaged. The other three builds have not been tested on their target hardware.


These are portable desktop packages. Extract the entire archive before launching. The program needs the libraries and resources shipped beside it. Keep your downloaded projects in a separate folder.

### Windows

1. Download the Windows ZIP for your processor. In File Explorer, right-click it and select **Extract All**.
2. Move the extracted folder to a permanent location such as `%LOCALAPPDATA%\Programs\SpiroStudio`.
3. Open that folder and double-click **SpiroStudio.exe**. Keep the adjacent folders, DLLs and licence files together.
4. For a shortcut, right-click **SpiroStudio.exe** and choose **Show more options → Send to → Desktop (create shortcut)**, or pin the running app to the taskbar.

### macOS

1. Download the macOS archive for your processor. Double-click the `.tar.gz` file in Finder to expand it.
2. Open the extracted folder and drag **SpiroStudio.app** to **Applications**. If you use a personal Applications folder, drag it there instead.
3. Launch **SpiroStudio** from Applications or Spotlight. To keep it on the Dock, use the app icon's **Options → Keep in Dock** menu.

### Linux

Extract the matching `.tar.gz` with your desktop archive manager. Open the extracted directory and launch **SpiroStudio**. The following commands assume the x64 archive is in your Downloads folder. For ARM64, change `x64` to `arm64` on the first line.

```sh
bundle=SpiroStudio-0.1.0-Linux-x64
mkdir -p "$HOME/Applications"
tar -xzf "$HOME/Downloads/$bundle.tar.gz" -C "$HOME/Applications"
cd "$HOME/Applications/$bundle"
./SpiroStudio
```

If a library is missing, run `ldd ./SpiroStudio | grep 'not found'` from the extracted directory. Install the package supplying the missing library from your distribution's software manager. Run SpiroStudio under your regular desktop account.

### Check the download

When **SHA256SUMS** is provided, compare your archive's hash with the matching line in that file. In the download directory, substitute your actual archive name for `FILE`.

| Platform | Command |
| --- | --- |
| Windows PowerShell | `Get-FileHash -Algorithm SHA256 .\FILE` |
| macOS Terminal | `shasum -a 256 FILE` |
| Linux terminal | `sha256sum FILE` |

**Signing:** These builds have no publisher signature or Apple notarization. Windows SmartScreen, macOS Gatekeeper or a managed device policy may block launch. Check the publisher and checksum before opening. If your device requires signing, use a signed build approved for that computer.

## Draw your first pattern

1. Select **New → Inside ring**. Type a name, such as *Eight golden loops*, in the Pattern panel.
2. Choose a circular outline. Set **Ring teeth** to **96**, **Gear teeth** to **36**, and **Pen offset** to **110%**.
3. Click **Guides**, then **Play**. Follow the gold pen as the small gear rolls around the fixed ring. Drag the progress slider to inspect a crossing. Choose **Designer** to see the complete path.
4. Open **Ink** and choose a colour. Select **Duplicate layer**, change the new layer's size to **72%**, and pick another ink. Open **Layers** to switch between them.
5. Select **Save to My projects**. Choose **Export → Editable .spiro** to keep a backup outside the app.

![Rolling gear, moving pen and trace playback in the designer](docs/screenshots/motion.png)

### How the rings rotate

The large ring stays still. A smaller gear rolls around it without slipping. With the gear **inside**, it spins in the opposite direction to its orbit. **Outside**, it spins in the same direction. **Rotation** sets the drawing's orientation. **Pen offset** measures the distance from the moving gear's centre to the pen. Try 0% for a circle, 100% for the rim and 110% for a pen just past the rim.

With 96 ring teeth and 36 gear teeth, the greatest common divisor is 12. The pen makes 36 ÷ 12 = **three orbits** before the path closes, and 96 ÷ 12 = **eight repeats**. The circular outline shows the underlying mechanism most clearly. Other outlines reshape the final trace.

## Feature guide

### Start with a template

Search **11,520 editable variations** in **12 collections**. Filter by collection or enter a repeat count. Click a preview to make your own copy. The library combines 24 repeat settings, eight variations and five outlines for each collection.

![The template browser with search, collection filter and editable design previews](docs/screenshots/templates.png)

### Choose a drawing mechanism

**New** offers eight starting points. Try an inside or outside rolling gear for traditional pen loops, a rose curve for flowers, or Lissajous for interwoven figures. Harmonic, Butterfly, Star weave and Ripple provide four more curve families. Change the outline, size, rotation, tooth counts or frequencies and pen offset to see how the shape responds.

![Eight starting mechanisms in the Create new gallery](docs/screenshots/mechanisms.png)

### Use a photograph or an inspiration recipe

In **Inspire**, choose from **36 recipes across 12 categories**, or click **Choose my image** to open a local picture. The app samples three colours from the central square and estimates the number of radial repeats. A centred flower or a wheel works well. For a landscape, adjust the repeat count yourself.

Change the colour swatches or set **Repeats** from 3 to 32. Compare the four variations and open one in Designer. Your drawing keeps the generated layers and colours. Keep the original image separately if you want to use it again.

![A flower reference, sampled colours, a repeat count and four pattern variations](docs/screenshots/inspiration.png)

### Get as much help as you need

After selecting a template or inspiration result, choose one of three options.

- **Design it myself** opens the pattern directly for editing.
- **Guide me** highlights one control at a time. Preview each change and undo it before moving on. The last step lets you try different finishes.
- **Design for me** adds a smaller, rotated layer with a contrasting ink. Undo it or keep editing. Use **Finish for me** on a drawing already in progress.

![A guided design step highlights the pen offset control and offers a preview](docs/screenshots/guided.png)

### Edit individual layers

Select a layer to change its geometry, colour, line width and opacity. Duplicate a layer to try a different size or angle. Use **Paper** to set a background for the whole composition. The trace slider and zoom controls let you inspect details. Guides stay out of the exported artwork.

### Save, reopen and move your work

| Action | Where to find it | What it does |
| --- | --- | --- |
| Continue a draft | Reopen SpiroStudio | Restores the most recent local draft when available. |
| Keep a version | **Save to My projects** | Stores a separate local copy under the current pattern name. |
| Reopen a version | **My projects** | Select a draft or a saved copy by name, time and layer count. |
| Back up a project | **Export → Editable .spiro** | Downloads the editable layers, paper, geometry, colours and timing. |
| Work on another computer | **My projects → Open project file** | Loads your transferred `.spiro` file into an editable draft. |

![My projects lists named drafts and saved copies with their layer counts](docs/screenshots/projects.png)

**Keep a backup.** The gallery lives in the current application profile on this computer. If the draft status reports a storage problem, immediately download an editable project. Save important files to a separate folder before changing computers, updating or uninstalling.

## Export options

| Format | Best use | Output |
| --- | --- | --- |
| **.spiro** | Continue editing | Native project with editable layers |
| **SVG** | Print and vector editing | Scalable paths with the chosen background |
| **PNG** | Still artwork | 2400 × 2400 pixels |
| **GIF** | Looping animation | 480 × 480 or 720 × 720 at 12 frames per second |
| **WebM** | Full drawing video | 1080 × 1080, VP8, target 30 frames per second |

**To animate the entire design**, open **Export** and choose **Layer by layer** or **All layers together**. Select 6, 12, 24 or 60 seconds. For GIF choose a size and press **Export animated GIF**. For WebM choose **Export video** and keep the window visible while it records. The finished pattern remains on screen for one extra second. Closing the export dialog cancels an active recording.

![Export dialog with editable and still formats, drawing order, duration, GIF and WebM controls](docs/screenshots/export.png)

## Help and walkthroughs

Choose **Help → Help centre** for 24 searchable topics, 92 reference entries and 14 guided tours. Press **F1** while a control is focused to find its explanation. Use **Ctrl+F** or **⌘F** in Help to search. Select **Show in studio** to locate a control in the live editor. The illustrated gear topic explains why the small gear turns as it travels.

![Offline Help Centre with searchable navigation and an illustrated explanation of gear rotation](docs/screenshots/help.png)

## Update or uninstall

Before either operation, export important projects to `.spiro` and reopen one backup to confirm it works. Keep those files outside the application directory.

**Update:** Quit SpiroStudio. Extract the new package to a fresh directory. Open it, check your projects and update any shortcuts. On macOS, replace the old application bundle in Applications after making your backup. Avoid merging runtime files from different versions.

### Uninstall on Windows

1. Close SpiroStudio and remove any pinned shortcuts.
2. Delete the extracted folder containing **SpiroStudio.exe**, including its adjacent resources.
3. For a full reset, press **Win+R**, enter `%APPDATA%`, and remove the **SpiroStudio** profile folder only after backing up your projects.

### Uninstall on macOS

1. Use **⌘Q** to quit the app. Drag **SpiroStudio.app** from Applications to the Trash.
2. For a full reset, choose Finder → **Go → Go to Folder** and enter `~/Library/Application Support/`. Remove the **SpiroStudio** profile folder after backing up your projects.

### Uninstall on Linux

1. Close the app and remove the extracted `SpiroStudio-0.1.0-Linux-x64` or `SpiroStudio-0.1.0-Linux-arm64` directory under `~/Applications`, or wherever you unpacked it.
2. Remove any launcher you created.
3. For a full reset, remove the **SpiroStudio** profile under `~/.config/` or your configured `XDG_CONFIG_HOME` after backing up.

**Removing profile data deletes local drafts and saved copies.** Check the exact folder name and contents before deleting it. If you only want to remove the application, leave the profile in place. Your exported files remain wherever you saved them.

## Troubleshooting

| Symptom | What to try |
| --- | --- |
| The app does not start | Confirm your CPU and OS match the archive. Extract the complete package again. Check the OS signing policy and the Linux libraries above. |
| The canvas looks empty | Choose **Designer**, reset zoom to 100%, and check the ink colour against Paper. Increase opacity or pen offset. |
| The centre is too dense | Try a simpler tooth ratio, reduce line width, or use **Guide me** to preview another finish. |
| The photo estimate looks wrong | Centre the subject in a square crop before choosing the image. Set the repeat count manually. |
| The animation is too large | Start with a six-second, 480-pixel GIF. Use WebM for longer drawings. |
| I cannot edit an exported image | Open the original `.spiro` file or a local copy in **My projects**. |

## About SpiroStudio

Designed and developed by **Subramoniam AB**. See **Help → About SpiroStudio** for the version and developer credit.

SpiroStudio uses Electron, Canvas and SVG. GIF encoding uses **gifenc** by Matt DesLauriers. Its licence is included in the application.
