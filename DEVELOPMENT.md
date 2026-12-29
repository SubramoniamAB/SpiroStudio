# Working with SpiroStudio

The application's original source code is available under the [MIT licence](LICENSE).
Preserve the [gifenc licence](gifenc-LICENSE.md) and bundled third-party notices.
The software licence does not grant permission to use the developer's likeness as an endorsement.

Use Node.js 22, npm and a graphical desktop. From the project root run:

~~~sh
npm ci --ignore-scripts --no-audit --no-fund
npm run build -- linux-x64
node smoke.cjs
~~~

Use the matching host target for the smoke test. Alternatives are linux-arm64,
win32-x64, win32-arm64, darwin-x64 and darwin-arm64. The build downloads its runtime.
Packaged applications go in dist/. On a headless Linux runner use a virtual display.
