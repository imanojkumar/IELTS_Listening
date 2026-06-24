# Audio files

Each test loads its audio from `/public/audio/<file>.mp3`, matching the `audio`
field in the test's JSON (e.g. `test01.json` → `"audio": "/audio/test01.mp3"`).

The files currently here (`test01.mp3`, `test02.mp3`) are **silent placeholders**
(a 30-second low tone) so the player UI — play/pause, seek, playback speed and
the time display — works out of the box.

## To publish a real test

1. Record or export the listening audio as an MP3 (mono, 96–128 kbps is plenty).
2. Name it to match the test JSON, e.g. `test03.mp3`.
3. Drop it in this folder. No code changes are needed.

The player handles a missing file gracefully (it shows a "couldn't load audio"
hint instead of crashing), so a test JSON can be added before its audio is ready.
