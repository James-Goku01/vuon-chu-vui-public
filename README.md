# Vườn chữ vui

A static Vietnamese reading app. Serve `index.html`, `style.css`, and `app.js` with any static web server; production does not need Node or a build step.

## Guided reading

- The large **▶️ Học cùng cô** button opens the first unfinished lesson. The first tap enables browser speech playback.
- Opening any lesson automatically reads a short instruction, then every word and sentence. The active text is highlighted and shown on the letter stage. A 2–7 second pause after each item lets the child repeat it.
- After narration, the check mark glows. Completing practice saves progress and highlights the next lesson arrow. The final lesson points back to the course.
- The speaker button replays the lesson. Individual words can still be replayed. Pause stops narration; play restarts it. Changing lessons, closing a lesson, or hiding the tab cancels the old sequence.
- Muting is saved on the device. The app supports Vietnamese, English, French, and German guidance; lesson text is always spoken in Vietnamese.
- Speech uses the browser’s installed voices, including Vietnamese voices whose names differ across Apple, Google, and Microsoft devices. Devices without a Vietnamese voice need an adult to install/enable one. Missing voices or blocked playback show a highlighted retry control. No microphone or speech recognition is used; completion records practice, not assessed reading ability.
- Glowing controls respect the device’s reduced-motion preference.

## Check changes

Requires Node 20 or later:

```sh
npm ci
npx playwright install chromium
npm test
```

To use an existing Chrome installation instead, set `CHROME_PATH` to its executable when running `npm test`.

The tests run the real page in Chromium with a deterministic speech mock. They verify narration order, pauses and highlights, cancellation, replay, mute persistence, progress, story lessons, voice loading/failure, and layouts at 320, 375, 768, and 1280 pixels. They do not verify voice pronunciation or actual audio output. Check those on the child’s target device, especially iOS Safari, before publishing.
