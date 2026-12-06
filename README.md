# NTML · Supersekt

QL formation; PL presentation comes later. Original WHATWG HTML reference: [725b644](https://github.com/Ailol/ntml/tree/725b6445ba0f148b9213c97db1d31bcd6dcdfef7). Original LICENSE retained. Independent profile, not a browser engine.

- supersekt.ql: theoretical contract.
- supersekt.mjs: executable reference; exact RGBA8 palette/index weight or raw fallback when the palette payload would not save bytes. The weight is a structured encoding, not a scalar or a complete wire format.
- mikro.mjs: HTML module bridge; snapshots an explicitly supplied application-owned Canvas and projects an admitted frame. Stops by clearing the output. The included static demo allows only an exact known 8x8 frame. No generic page capture, remote assets, animation loop, program execution, or telemetry.
- index.html / mikro.css: reusable viewport; zero additional HTML per frame.
- test.mjs: deterministic reference tests.

## Nano

Kvante requires an explicit policy returning exactly true. Unknown, invalid or throwing policies fail closed. The demo's policy admits only its known raster, not arbitrary image content. The mouse register uses unsigned 64-bit BigInt: x16/y16/event8/state8/region16, low to high; only the local primary pointer event in the designated region is admitted. Idle is allowed. Coordinates are not retained or sent. Register checks do not establish user identity or authorization.

These are application-level controls, not a secure sandbox, parental controls, a content classifier or an enforceable boundary against hostile same-origin JavaScript. The browser and trusted caller must enforce isolation and permissions. Other page content is not blocked. No physical vibration or quantum operation. Program formations and native QL/PL are specified only; arbitrary programs are not executed.

## Run

Serve this directory on loopback: `python -m http.server 8000 --bind 127.0.0.1`. Open http://127.0.0.1:8000/. Use the stop button to clear the demo. The raster producer can supply an owned 2D canvas to intersekt with an explicit trusted policy. Cross-origin tainted readbacks are rejected by the browser. No full-page capture.

Run `node test.mjs` for the reference tests. 159 assertions executed and passed in the JavaScript execution environment from which these functions were serialized. Node module execution and browser rendering not independently tested in this turn. No cross-browser or child-safety certification.

Prior C PNG shell is preserved in history. No rasterizer supplied.
