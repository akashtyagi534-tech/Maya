# Maya — Licence Notices

Open-source licence notices for the components included with **Maya 5.2.83**, separated by licence type. Every licence has its own page (static HTML, no build step needed to view).

Live site: https://akashtyagi534-tech.github.io/Maya/

## Licence pages

| Licence | SPDX | Components | Included for |
|---|---|---|---|
| [MIT License](mit/index.html) | `MIT` | 6 | DTLN-aec; Fluent Emoji; ONNX Runtime 1.20.0; Pocket TTS — code; PocketTTS.cpp; Indus Pocket TTS text normaliser — code |
| [ISC License](isc/index.html) | `ISC` | 1 | Lucide icons |
| [SIL Open Font License 1.1](ofl/index.html) | `OFL-1.1` | 4 | JetBrains Mono; Lilita One; Nunito; Rajdhani |
| [Apache License 2.0](apache/index.html) | `Apache-2.0` | 5 | SentencePiece 0.2.1; YAMNet; 3D-Speaker ERes2NetV2; EmbeddingGemma 2; WebRTC third-party components |
| [Creative Commons Attribution 4.0 International](cc-by-4.0/index.html) | `CC-BY-4.0` | 5 | Pocket TTS (model weights); Pocket TTS Hindi (model weights); Vaani dataset; IndicVoices dataset; Hunter TTS voice |
| [BSD 3-Clause License](bsd-3-clause/index.html) | `BSD-3-Clause` | 2 | WebRTC AEC3; Protocol Buffers & Darts-clone (inside SentencePiece) |

## Structure

- `index.html` — landing page with all licence types
- `<licence>/index.html` — canonical licence text + components + copyright notices
- `licenses/<licence>/` — raw upstream licence and third-party notice files
- `data/notices.json` — structured source of truth
- `scripts/build.mjs` — regenerates all HTML + README (`node scripts/build.mjs`)

## Notes

- Licence files are reproduced verbatim from the published upstream notices.
- Source-code licences and model-weight licences are listed separately. Some components (Pocket TTS, Indus Pocket TTS, SentencePiece, WebRTC AEC3) carry more than one licence — cross-links point to the matching page.
- `CC-BY-4.0`, `OFL-1.1`, `Apache-2.0`, `MIT`, `ISC` and `BSD-3-Clause` texts belong to their respective authors.

_Generated 2026-12-29_
