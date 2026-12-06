screen{
    cir{
        device ≡ display
        source ≡ admitted(.nit)
        viewport ≡ bounded_extent
        interaction ≡ .ntml.knob
    }

    rep(base,phase){yield(u6(phase),perspective(base,phase))}
    present(formation){yield(admitted(formation),scale(formation,viewport))}
    retain ≡ immutable_source
    execution ≡ none
}
