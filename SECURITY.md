# Security Policy & Architecture

FontCraft Studio is engineered as a zero-telemetry, 100% client-side static web application.

## Built-In Security Safeguards

- **Strict Content Security Policy (CSP)**: Production builds enforce `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self';` (with `frame-ancestors 'none'` included in `_headers`).
- **Self-Hosted Typography Assets**: Fonts (`Plus Jakarta Sans`, `Instrument Serif`, `JetBrains Mono`) are bundled directly via `@fontsource` so visitors never leak IP addresses or referrers to external font CDNs.
- **XSS Prevention**: Zero use of `dangerouslySetInnerHTML`, `innerHTML`, `eval`, or `new Function()`. All user text renders exclusively via escaped React JSX text nodes and Canvas `fillText()`.
- **DoS / Resource Bounds**: Input text is bounded to 2,000 Unicode code points without splitting UTF-16 surrogate pairs, and Zalgo combining diacritics are capped at 8 marks per character.
- **Validated Local Persistence**: Preferences (`theme`, `favorites`, `history`) use strict schema validation and length limits before parsing from `localStorage`.
