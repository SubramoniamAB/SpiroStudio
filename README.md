# SpiroStudio

Offline desktop application for drawing and animating mathematical curves. Open **Help → Help centre** in the app, or press F1 over a control. Help includes the gear diagram, searchable topics and 14 guided tours. **Help → About SpiroStudio** shows the developer portrait and app version.

[Printable handbook](SpiroStudio-Handbook.pdf) · [Screen design review](SpiroStudio-Review.pdf)

## Start a drawing

1. Select Templates to open a recipe, New for one of eight drawing methods, or Inspire to choose a subject or local image.
2. Choose a template or variation and decide whether to work by hand, use Guide me, or ask Design for me to add an editable accent layer.
3. For the rolling gear select Circle, enable Guides and press Play. Try 96 ring teeth and 36 gear teeth. You will see eight repeats in three orbits.
4. Give the project a name. Save a copy in My projects and export an editable .spiro file to move the design to another computer.
5. Export PNG, SVG, GIF or WebM for sharing. Use the drawing order and time controls before exporting an animation.

## Run a desktop package

Choose the matching OS and CPU. The Actions download contains two compressed folders per operating system. Extract the archive for the appropriate CPU before opening the app. Keep the executable with its application files.

| Platform | Package | Launch after extraction |
| --- | --- | --- |
| Linux Intel or AMD 64-bit | linux-x64 | ./SpiroStudio |
| Linux ARM64 | linux-arm64 | ./SpiroStudio |
| Windows Intel or AMD 64-bit | win32-x64 | SpiroStudio.exe |
| Windows ARM64 | win32-arm64 | SpiroStudio.exe |
| Mac with Apple silicon | darwin-arm64 | SpiroStudio.app |
| Mac with Intel processor | darwin-x64 | SpiroStudio.app |

These are portable, unsigned development builds. macOS Gatekeeper and Windows SmartScreen may require a signed release under managed policies. macOS packages built on macOS are preferred for the native bundle metadata. On Linux use a graphical desktop with Chromium sandbox support and standard GTK libraries.

## Reproduce the build

Use Node 22 and npm. Run the following in the project root.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run build
node smoke.cjs
```

An individual build accepts target names such as `npm run build -- linux-x64`. The test starts the packaged application for the host with a temporary profile. It checks geometry, editable layers, photo input, the help panel, navigation, file recovery and output encoders. Run on a graphical desktop or in a virtual display on Linux. The cloud workflow builds both architectures for each OS and tests the host architecture. Refer to the actual workflow run for results.

## Files and privacy

Application logic and image processing run locally. Reference photographs supply colours and estimated repetition. The generated design is stored separately from the source image. Drafts and saved copies live in local application storage. Keep .spiro files for backups. The offline web preview opens from index.html and uses its own browser storage.

The application uses Electron, Canvas and SVG. The animated GIF encoder is gifenc by Matt DesLauriers. Its licence is bundled with the application.
