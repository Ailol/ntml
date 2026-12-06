# NTML · Instant View

`instant.view` is the root declaration. `screen.ql` defines the display contract.

- device: a screen contract, or a separately admitted realization backend.
- structure: `figma` is a descriptive design-structure binding, not a live Figma connection.
- code: choose one binding from the code modes below. The default is `code ≡ .`.
- entry: the explicit QL contract, `supersekt.ql`.
- .nml: an independently selected Designer or UU weight, retained unchanged. No weight asset is bundled.
- .ntml: one adjustable phase knob, integer 0 through 63, starting at zero. These are phase indices, not degrees. The chosen perspective must not rewrite the original weight. Phase zero is the intended base view.
- .kvante: explicit admission on every proposed formation; unknown or rejected decisions stop projection.

The phase mapping, file grammar, device binding, native execution backend, Figma adapter and interactive knob are **not implemented**. The declarations are proposed contracts; the existing HTML TV remains a separate static presentation. No JavaScript or C runner is added.

## Code modes

```plaintext
code ≡ .
or
code = appservice
or
code ~ close to image
```

- `≡` — declared reference to a local project, file or solution descriptor.
- `=` — explicitly bound application service; the service must be separately configured and admitted.
- `~` — inferred candidate associated with the image or visual formation. Similarity is not equivalence or authorization; unresolved candidates remain unbound.

These are mutually exclusive alternatives, not three simultaneous declarations. No mode by itself permits execution, directory traversal, network access or service invocation. The source weight remains immutable and the NTML phase knob remains the sole adjustable presentation parameter. These binding semantics are proposed, not implemented.

## Native HTML fallback

HTML is the native host. NTML is the formation. PL comes after.

`index.html` opens a local, sandboxed `tv.html` automatically. The TV presents `nano.png` when supplied by the raster producer. No raster is bundled. No JavaScript, C, external CSS, framework, capture or telemetry. The TV is visible and separate from the host, not a hidden observer. Serve the directory over a trusted local HTTP server; place the intended raster beside the HTML files. The browser loads the frame once; live updates are not implemented.

## Dispatch boundary

The [HTML iframe specification](https://html.spec.whatwg.org/multipage/iframe-embed-object.html#the-iframe-element) already defines native nested document navigation. The frame grants no sandbox exceptions. Its CSP limits image resources to its own site when enforced. These are limited browser controls, not a complete security or child-safety system.

`supersekt.ql` remains the formation contract. The [HTML script specification](https://html.spec.whatwg.org/multipage/scripting.html#the-script-element) treats a custom MIME type such as application/ql as a data block, not executable code. A future native QL dispatch hook must recognize that type, parse a bounded QL grammar, bind only admitted inputs, verify constraints, and deliver an approved raster or an empty projection. It must not acquire host document access or execute arbitrary programs. This is a proposed browser integration, not a change to the WHATWG standard or an implemented runner. The static TV does not execute QL, enforce Kvante, observe other pages, or process mouse registers. Admission belongs to the future realization layer; only already-admitted raster material should be supplied.

## Verification

The host and TV were checked for absence of scripts and for the intended iframe sandbox and CSP declarations. Chromium navigation to the temporary loopback fixture was blocked by the test environment (ERR_BLOCKED_BY_ADMINISTRATOR). Runtime behavior and cross-browser compatibility remain unverified.

Original [WHATWG HTML](https://github.com/whatwg/html) reference retained at [725b644](https://github.com/Ailol/ntml/tree/725b6445ba0f148b9213c97db1d31bcd6dcdfef7). Original LICENSE retained. The earlier JavaScript reference is preserved in [a5ad8b6](https://github.com/Ailol/ntml/tree/a5ad8b68c0e03577be79b0c3b8df8398a0fdb655), not used by this profile.
