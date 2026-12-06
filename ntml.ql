ntml{
    cir{
        source ≡ local_png
        presentation ≡ html_image
        raster ≡ external
    }

    form(image){yield(local_png_name(image), html(image))}
    effect ≡ local_presentation
}
