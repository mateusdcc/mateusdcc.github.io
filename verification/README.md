# Release verification

Verified on 2026-07-30 against the production output in `dist/`.

## Automated gates

```text
npm test       20 passed, 0 failed
npm run check  source limits and complexity passed
npm run build  production output generated
npm diff check no whitespace errors
```

The static server returned `200` for `/`, served `assets/js/main.js` as JavaScript, and returned the built application shell.

## Browser checks

Chromium was exercised at `1440x1000` and `390x844` using the exact compiled ES modules and production CSS.

Confirmed behavior:

- The initial about buffer renders meaningful content.
- All four primary tabs switch buffers.
- `3` opens the chronological changes buffer.
- `:` focuses the command line.
- `:contact` opens the direct-contact buffer.
- The email is a `mailto:` link and copy gracefully falls back to selection.
- Unknown commands report a status-line error without breaking the interface.
- The about-buffer project control opens the projects buffer.
- Desktop and mobile layouts have no document-level horizontal overflow.
- Chromium reported no console errors or uncaught page errors.

The hosted browser environment blocked direct loopback navigation by policy. The static server was therefore tested separately over HTTP, while Chromium loaded the same production module graph through data URLs. This preserves module scope and executes the compiled application without a test-specific bundle.

## Captures

- `desktop.png` — selected projects buffer at 1440x1000.
- `mobile.png` — selected projects buffer at 390x844.
