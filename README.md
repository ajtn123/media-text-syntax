# Media & Subtitle Syntax Highlighting for VS Code

A lightweight, declarative VS Code extension (targeting VS Code `^1.150.0`) with spec-complete TextMate syntax highlighting and language configurations for:

- **`.ass` / `.ssa`** — Advanced SubStation Alpha & SSA v4 (`[Script Info]`, `[V4+ Styles]`, `[Events]`, `[Fonts]`/`[Graphics]` UU-encoded blocks, `Marked=` SSA v4 events, vector drawing `\p1`…`\p0` and `\clip` commands, full override tags, hex colors, case-insensitive keywords)
- **`.srt`** — SubRip subtitles (cue indices, flexible timestamps, coordinates, case-insensitive HTML tags with cue-boundary bleed protection, legacy `{b}`/`{i}`/`{u}` tags, ASS overrides)
- **`.lrc`** — Synchronized lyrics (standard vs. custom metadata ID tags, typed `[offset:]` & `[length:]`, chained line timestamps, enhanced `<mm:ss.xx>` word timestamps, sections, speakers, comments)
- **`.cue`** — Cue sheets (case-insensitive CDRWIN commands, `REM` metadata, `CATALOG` 13-digit & `ISRC` 12-char validation, valid/invalid `TRACK`/`INDEX`/`MM:SS:FF` frame & unclosed-string highlighting, extended audio `FILE` types)
- **`.m3u8` / `.m3u`** — Extended M3U & RFC 8216/8216bis HLS playlists (`#EXTM3U`, `#EXTINF` with IPTV attributes, `#EXT-X-*` tags, `{$VAR}` substitution, attribute lists, resolutions, hex, ISO dates, URIs)
- **`.vtt`** — W3C WebVTT (`WEBVTT` + header metadata, `NOTE` blocks, embedded CSS `STYLE` blocks, typed `REGION` blocks, full cue settings, cue-boundary bleed protection, `<v>`/`<c>`/`<lang>`/`<ruby>`/`<rt>` tags, inline timestamps, entities)

## Quick Start

1. Open this folder in VS Code.
2. Press **F5** to launch an Extension Development Host window with `samples/` pre-opened.
3. Inspect scopes with **Developer: Inspect Editor Tokens and Scopes**.

## Validate & Package

```bash
npm run validate
npm run package
```
