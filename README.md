# NTML · reusable Canvas

Independent minimal presentation profile based on the [WHATWG HTML Standard](https://github.com/whatwg/html). The original reference remains in Git history at [725b644](https://github.com/Ailol/ntml/tree/725b6445ba0f148b9213c97db1d31bcd6dcdfef7). Original LICENSE retained.

QL defines formation; the browser adapter presents a raster produced elsewhere. No rasterizer, weights or QL compiler included.

One reusable 500-byte HTML shell and 1546-byte JavaScript adapter. New local PNG scenes require zero additional HTML markup; a fresh browser document still requires a bootstrap. Native presentation is a separate path.

## Nano profile (proposed)

Local user-selected PNG only; 8 MiB file limit and maximum 2048 pixels per side before decode. Browser decoding, one static Canvas draw, no animation loop, no upload or external assets. Restrictive CSP, accessible file label and status. This is a limited preview profile, not a sandbox, parental control, content filter or security guarantee. Browser vulnerabilities and image content still matter. Serve only trusted application files.

## Run

Open index.html with canvas.js beside it. If the browser restricts local scripts, serve the directory via a trusted local static server, e.g. `python -m http.server 8000 --bind 127.0.0.1`, then visit http://127.0.0.1:8000/. Choose a local PNG using the file picker.

Optional C99 generator:

    cc -std=c99 -O2 -Wall -Wextra -Werror ntml.c -o ntml
    ./ntml > index.html

The generator writes HTML, not pixels. Use byte-preserving redirection.

## Verification

Linux C99 compilation and byte-for-byte comparison with index.html: PASS.
Node syntax check of canvas.js: PASS.
Chromium 144 navigation to both file:// and loopback HTTP was blocked by the test environment policy. Browser drawing, CSP behavior, cross-browser support and raster integration remain unverified. The QL interface is theoretical.

The previous 210-byte PNG-only presentation is preserved in Git history. The new adapter is larger because it adds Canvas, file admission and status feedback. It does not preserve all HTML functionality.
