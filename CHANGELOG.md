# Change Log

## 1.1.0

- Spec-complete upgrades across all six grammars:
  - **ASS/SSA**: SSA v4 `Marked=` support, case-insensitive keywords, flexible comma/margin spacing, `[Fonts]`/`[Graphics]` UU-encoded blocks, vector drawing commands (`\p1`…`\p0`, `\clip`/`\iclip`), and `\kt`/`\fsc`/`\jitter` tags.
  - **SRT**: Case-insensitive HTML tags, blank-line cue-boundary bleed guards, legacy `{b}`/`{i}`/`{u}` tags, and flexible timestamp widths.
  - **LRC**: Standard vs. custom ID tags and typed `[offset:]` / `[length:]` values.
  - **CUE**: Case-insensitive commands, `CATALOG`/`ISRC` format validation, `MM:SS:FF` range validation (`<60s`, `<75f`), `invalid.illegal.*` scopes for malformed tokens/unclosed strings, and extended audio container `FILE` types.
  - **M3U8**: RFC 8216bis `{$VAR}` substitution and extended HLS enums.
  - **WebVTT**: Header metadata lines, typed `REGION` & cue setting values, and cue-boundary bleed guards.

## 1.0.0

- Initial release targeting VS Code `^1.150.0`.
