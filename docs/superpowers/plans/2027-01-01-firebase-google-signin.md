# Agila Talk Google Sign-in Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Agila Talk on Firebase, with Google sign-in, private progress per user and recorded Filipino voices.

**Architecture:** Copy the current app into `firebase/public/` and leave the Claude version untouched. A small module `cloud.js` replaces the Claude database. Recordings are static MP3 files, with the device voice as fallback.

**Tech Stack:** Plain HTML, CSS and JavaScript; Firebase Hosting, Auth (Google) and Firestore; Firebase emulators (needs Java); Node test runner.

**Spec:** `docs/superpowers/specs/2027-01-01-firebase-google-signin-design.md`

## Global Constraints

- All paths below are relative to `agila-talk/firebase/`, except `docs/`.
- Only `public/` is hosted.
- No build step. The Firebase SDK loads as ES modules from `https://www.gstatic.com/firebasejs/<version>/`; pin the version that `npm view firebase version` prints.
- The app reads its config from `/__/firebase/init.json`.
- Local work uses project id `demo-agila`, so no real project is needed until Task 5.
- The ElevenLabs key is never written to a file or shipped in the app.
- Keep the `tuko-v1` localStorage keys.
- Voices: Ate Ganda `TZ7BhD9tnZ1MiqZognh2` (folder `ganda`, default), Jepoy `fxMN95BMmBhLyhygg0gt` (folder `jepoy`).
- Do not publish or download files without the user's yes.

## Review Focus

1. Shared phone: a second person signs in and must not receive the first person's progress (Task 3).
2. Save fails or the phone is offline: progress stays, "not synced" shows, the next save retries (Task 3).
3. Sign-in popup closed or blocked, or the link opened inside Messenger or Facebook: say to open it in Chrome or Safari (Task 2).
4. Same account on two devices: points already earned never go down (Task 3).
5. Recording missing or not loading: the device voice speaks (Task 4).

---

### Task 1: Standalone copy without Claude

**Files:**
- Create: `public/index.html`, `public/app.js`, `public/data.js`, `public/letters.js` (copied from `agila-talk/`), `firebase.json`, `package.json`, `.gitignore`, `test/static.test.js`

**Interfaces:**
- Produces: `package.json` scripts `test` (`node --test test/*.test.js`) and `emulate` (`firebase emulators:start --project demo-agila`).

- [ ] Run `git init` in `agila-talk/`.
- [ ] Copy the four files and write the failing test `no Claude dependency left`: `public/app.js` does not match `/window\.claude|claude:/` or `/use\('(tts|sample|db|user)'\)/`, and `public/index.html` does not match `/claude/i`.
- [ ] Run `npm test`. Expected: FAIL.
- [ ] Remove the Claude code: `use`, `tts`, `sample`, `why`, `chat`, `mkStory`, the Talk view and its actions, the "Make a new story" block, the `hot` snapshot code and the `db` sync block. `NAV` has five entries and `nav .in` has `repeat(5,1fr)`. Remove the "Good talker" badge, which only chat can earn.
- [ ] `firebase.json`: hosting `public: "public"`; Firestore rules `firestore.rules`; emulators auth 9099, firestore 8080, hosting 5000.
- [ ] Run `npm test` (PASS), then `npm run emulate`; finish one lesson with no console errors.
- [ ] Commit `standalone copy of Agila Talk`.

### Task 2: Google sign-in and security rules

**Files:**
- Create: `public/cloud.js`, `firestore.rules`, `test/rules.test.js`
- Modify: `public/index.html`, `public/app.js`

**Interfaces:**
- Produces `window.Cloud`: `signIn(): Promise<void>`, `signOut(): Promise<void>`, `onUser(cb: ({uid, name} | null) => void)`, `get(path): Promise<object | null>` (rejects when offline with nothing cached), `update(path, fn: (old: object | null) => object): Promise<void>` (transaction), `del(path): Promise<void>`, `onBoard(cb: (rows: {id, name, week, pts}[]) => void)`. `cloud.js` fires `window` event `cloud-ready`.

- [ ] Write failing tests with `@firebase/rules-unit-testing`:
  - `owner reads and writes own progress`: alice succeeds on `users/alice` and `users/alice/profiles/progress`.
  - `others cannot`: bob and a signed-out visitor fail to read or write alice's documents.
  - `board`: signed-in users read; alice writes `board/alice` only; signed-out fails.
  - `board shape`: a write fails unless keys are exactly `name` (string, 20 characters at most), `week` (string) and `pts` (number, 0 or more).
- [ ] Run `firebase emulators:exec --only firestore --project demo-agila "node --test test/rules.test.js"`. Expected: FAIL.
- [ ] Write `firestore.rules` and rerun. Expected: PASS.
- [ ] Write `cloud.js`: Google popup sign-in; connect to the emulators when `location.hostname` is `localhost`.
- [ ] Add "Sign in with Google" and "Sign out" at the top of the **Me** tab, with the line "Sign in to keep your progress on every device." Any sign-in error shows "Sign-in did not work. Open this page in Chrome or Safari and try again."
- [ ] Check in the emulator: sign in, sign out, and close the popup to see the message.
- [ ] Commit `add Google sign-in and rules`.

### Task 3: Saving progress

**Files:**
- Create: `public/sync.js`, `test/sync.test.js`
- Modify: `public/app.js`, `public/index.html`

**Interfaces:**
- Consumes: `window.Cloud` from Task 2.
- Produces `sync.js` (browser global and `module.exports`): `mergeProgress(into, from, isLang): into` (the current `merge` body, moved unchanged, plus `voice` in the newer-wins keys) and `localAction(ownerUid: string | null, uid: string): 'merge' | 'discard'`.

- [ ] Write failing tests:
  - `first sign-in keeps device progress`: `localAction(null,'alice')` is `'merge'`.
  - `same user merges`: `localAction('alice','alice')` is `'merge'`.
  - `another user never inherits`: `localAction('alice','bob')` is `'discard'`.
  - `points never go down`: merging `{xp:{d:10},at:2}` into `{xp:{d:30},at:1}` leaves `xp.d === 30`.
- [ ] Run `npm test` (FAIL), write `sync.js`, rerun (PASS).
- [ ] In `app.js`: paths become `users/{uid}` (roster), `users/{uid}/profiles/{id}` and `board/{uid}`. Progress writes use `Cloud.update` with `mergeProgress`, so a second device cannot lower points.
- [ ] Store the signed-in uid in `tuko-v1-owner`. On `'discard'`, and on sign-out after all writes succeed, remove every `tuko-v1*` key and reload. With unsynced writes, sign-out asks first.
- [ ] `flush()` keeps failed writes, shows "Saved on this device, not synced yet." and retries them on the next save.
- [ ] Check in the emulator with two accounts in one browser, then the same account in a second browser. Stop the Firestore emulator during a lesson to see the message, restart it and save again.
- [ ] Commit `save progress per user`.

### Task 4: Filipino recordings

**Files:**
- Create: `tools/record.mjs`, `public/audio/{ganda,jepoy}/fil/0.mp3` to `65.mp3`, `test/audio.test.js`
- Modify: `public/app.js`

**Interfaces:**
- Produces: `S.voice: 'ganda' | 'jepoy'` (default `'ganda'`); `clipFor(lang, text, voice): string | null`, returning `audio/{voice}/fil/{i}.mp3` where `T.fil[i] === text` and `lang === 'fil'`. It lives in `sync.js`, taking `T` as a fourth argument.

- [ ] Write failing tests: `clipFor` returns `audio/ganda/fil/0.mp3` for `'Kumusta'`, `null` for unknown text and for `lang: 'es'`; and `every Filipino phrase has two recordings` (132 files, each larger than 1 KB).
- [ ] Write `tools/record.mjs`: reads `ELEVENLABS_API_KEY` from the environment, calls text-to-speech with model `eleven_v4` for each `T.fil` line and both voice ids, and skips files that exist, so a rerun charges nothing twice.
- [ ] Ask the user to approve about 1,400 credits and 132 files, and to set the key in their own terminal. If the API rejects a voice id, the user adds that voice to My Voices.
- [ ] Record. Run `npm test`. Expected: PASS.
- [ ] `speakText` plays the clip when `clipFor` returns one (`playbackRate` 0.7 for Slow), and falls back to the device voice on any play error. `hush()` also stops the clip.
- [ ] Add a voice choice (Ate Ganda, Jepoy) to the **Me** tab.
- [ ] The user listens to all phrases and lists any to redo.
- [ ] Commit `add Filipino recordings`.

### Task 5: Real project and publish

**Files:**
- Create: `.firebaserc`

- [ ] The user, in the Firebase console: creates a project on the free plan, adds a web app with Hosting, turns on Google under Authentication, and creates a Firestore database in `asia-southeast1`.
- [ ] Check the current free-plan limits and tell the user.
- [ ] The user runs `firebase login`. Then `firebase use --add`.
- [ ] Ask before `firebase deploy`.
- [ ] On the live site: sign in on a phone and a computer, confirm progress follows, check the microphone in Chrome, and check a second account sees none of the first.
- [ ] Commit `add project config`.
