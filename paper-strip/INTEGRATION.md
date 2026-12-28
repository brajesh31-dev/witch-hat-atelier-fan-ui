# Integrating Paper Strip

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; actual publication pending; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/atelier-paper-strip@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract. Load [CSS](paper-strip.css) and deferred [classic script](paper-strip.js) once after nodes exist. Use independent document/iframe rather than duplicate IDs; no import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#length` | `HTMLInputElement` | type=range, min=20, max=100 |
| `#strip` | `HTMLInputElement` | type=range, min=5, max=30 |

Native virtual sheet and strip lengths derive floor division and remainder. One span per full strip plus optional leftover, width ratios illustrative. If strip longer than sheet, zero strips and sheet remainder; exact division no leftover span. No real physical cutting/material/engineering instructions.

Host persistence or actual services outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
