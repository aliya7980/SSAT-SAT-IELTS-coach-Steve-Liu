# Christmas homepage — review edition

## Files and preview

`index.html` remains unchanged and active. `index-original.html` is a byte-for-byte backup. `index-christmas.html` preserves the original navigation, learning links, content, inline script and mascot, and adds a local seasonal stylesheet/module.

From the repository root:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Open http://127.0.0.1:8765/index-christmas.html . Serve over HTTP rather than double-clicking; ES modules require it. Nothing has been committed, pushed or deployed.

## Controls

- Snow off / Light snow / Heavy snow use one Canvas renderer. Off clears flakes immediately while the covered roofs and ground remain. Preference is stored only in this browser, and storage failures are tolerated.
- Reduced motion starts with snow off and freezes the village, candlelight, tree lights and Santa. A separate Pause scene control freezes all seasonal animation; selecting snow cannot override reduced motion.
- Santa is a keyboard-accessible button and repeats the greeting on activation. Automatic greetings occur only while the scene is visible and moving.
- Music defaults off. Play music starts the synthesized Jingle Bells chorus only after a deliberate click. The same button pauses/resumes; Volume adjusts gain. Music stops when the tab is hidden and requires another deliberate click to resume. No audio files, network requests or autoplay.
- Village World caps at 25 fps and 1.5× density; the extension reduces mobile snow counts. Hidden/offscreen decorative motion pauses. Upstream data-update timer remains (1 second), without offscreen drawing.

## Activation — only after owner approval

Review and save any subsequent changes to the live homepage first. Do not blindly overwrite a newer homepage or the backup.

```sh
cp index-christmas.html index.html
```

The Classic homepage link continues to open `index-original.html`. No automatic redirects. After Christmas, preserve any newer nonseasonal edits, then restore:

```sh
cp index-original.html index.html
```

Keep the Christmas edition and seasonal assets for next year. Deployment requires a separate approved commit/push.

## Validation on 2026-12-10

- Original index and backup match exactly; all original heading/link text and hrefs retained; original inline scripts retained.
- Local assets, module imports, fragment links and learning destinations checked for existence.
- Actual browser inspection at 1280px desktop and 390px phone widths. No horizontal page overflow at 390px. Village, cottages, tree, Santa and learning cards rendered.
- Exercised all three weather radio controls, persisted Heavy snow through reload, scene pause/resume, Santa greeting, music play/pause states and keyboard volume adjustment. Browser console showed no errors/warnings.
- Music synthesis executed without browser errors, but sound quality was not audibly assessed.
- Reduced-motion handling, hidden-tab logic and print CSS reviewed in code; OS reduced-motion emulation and print preview were not available in this test surface. Real-device iPhone Safari/Android testing remains for owner review.
- Third-party source and original MIT notice bundled locally. No new frameworks or CDN dependencies.

See `assets/christmas/LICENSES.md` for complete attribution. The original homepage's existing mascot and scripts are preserved; their pre-existing behavior is outside this update.
