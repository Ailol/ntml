#include <stdio.h>
#include <string.h>

static int image_name(const char *s)
{
    size_t n = strlen(s), i;
    if (n < 5 || n > 128 || s[0] == '.' || strcmp(s+n-4, ".png")) return 0;
    for (i=0; i<n; ++i) {
        unsigned char c = (unsigned char)s[i];
        if (!((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') ||
              (c >= '0' && c <= '9') || c == '_' || c == '-' || c == '.')) return 0;
    }
    return 1;
}

int main(int argc, char **argv)
{
    const char *image = argc == 2 ? argv[1] : "teapot.png";
    if (argc > 2 || !image_name(image)) return 1;
    if (printf("<!doctype html>\n<html lang=\"en\">\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>NTML</title>\n<body>\n<img src=\"%s\" alt=\"Teapot raster\">\n</body>\n</html>\n", image) < 0) return 2;
    return fflush(stdout) == EOF ? 2 : 0;
}
