# NTML · minimal HTML

GP's independent presentation lane. The full WHATWG HTML Standard reference is retained on main at [725b644](https://github.com/Ailol/ntml/tree/725b6445ba0f148b9213c97db1d31bcd6dcdfef7). Original upstream: [whatwg/html](https://github.com/whatwg/html); original LICENSE retained. This branch is a deliberately limited independent profile, not a replacement for the HTML Standard or a browser engine.

The C99 program emits a 210-byte default HTML document. Only a local PNG basename is accepted as input; the raster producer owns image generation. The HTML has a title, character encoding, viewport, image and alternative text. No scripts, CSS framework, network fetching by the C program, parser, or rasterizer. A browser is still required for display. The referenced image must be placed next to index.html; the program does not verify image existence, format or content. The QL file is a theoretical interface, not an executable compiler input.

Build (GCC or Clang):

    cc -std=c99 -O2 -Wall -Wextra -Werror ntml.c -o ntml
    ./ntml teapot.png > index.html

Windows (GCC):

    gcc -std=c99 -O2 -Wall -Wextra -Werror ntml.c -o ntml.exe
    .\ntml.exe teapot.png > index.html

Use a shell with UTF-8 redirection (cmd.exe or PowerShell 7.4+); Windows PowerShell 5.1 may emit UTF-16 when using redirection.

Local Linux validation: C99 compilation succeeded; three valid filenames, eleven invalid filenames, excess arguments and default output tested. All 16 cases passed. Browser rendering and teapot integration not yet tested.

The branch intentionally omits the upstream specification and demo assets from its working tree, while preserving Git history. The 210-byte output is not equivalent to the 8,168,487-byte specification; they serve different roles. No claim that 99% of browser functionality has been preserved.
