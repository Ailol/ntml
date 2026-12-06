ql{
    .nml{
        weight ≡ compact(weights)
        restore(weight) ≡ weights
    }
    .html{
        present
        running
    }
    .ntl{
        obsrv(owned_canvas)
        yield(spektrum)
    }
    .ntml{
        rep(.nml,.ntl)
        formation ≡ image | program
    }
    .kvante{
        admissible ≡ explicit_policy(.ntml)
        vibrate ≡ !admissible
    }
    .mReg{
        register ≡ u64
        cage ≡ x16 | y16 | event8 | state8 | region16
        admit ≡ idle | valid_interaction
    }
    supersekt{
        yield(.kvante.admissible && .mReg.admit,.ntml)
        otherwise ≡ stop_projection
    }
}into(.nit);
