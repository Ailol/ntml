ntml{
    cir{
        source ≡ local_png
        presentation ≡ canvas
        raster ≡ external
        extent ≡ [1,2048]
        bytes_max ≡ 8388608
    }

    form(image){yield(admitted_png(image), static_canvas(image))}
    effect ≡ local_presentation
}
