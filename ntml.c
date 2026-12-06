#include <stdio.h>

int main(void)
{
    if (fputs(
        "<!doctype html>\n"
        "<html lang=en>\n"
        "<meta charset=utf-8>\n"
        "<meta name=viewport content=\"width=device-width,initial-scale=1\">\n"
        "<meta http-equiv=Content-Security-Policy content=\"default-src 'none'; script-src 'self'; img-src blob:; base-uri 'none'; form-action 'none'\">\n"
        "<title>NTML</title>\n"
        "<label>Raster <input id=file type=file accept=.png></label>\n"
        "<p id=status role=status>Choose a local PNG.</p>\n"
        "<canvas id=map width=1 height=1 role=img aria-label=\"Raster preview\"></canvas>\n"
        "<script src=canvas.js></script>\n"
        , stdout) == EOF) return 1;
    return fflush(stdout) == EOF ? 1 : 0;
}
