# Agila Talk with Google sign-in

Status: waiting for your approval.

## Why

Learners do not have Claude accounts. Each one should sign in with Google and keep their own progress. The voice should sound natural and be the same on every phone.

## Goals

- Sign in with any Google account (Gmail or church).
- Each user's points, streak, lessons, letters and badges follow them to any device.
- Same screens, lessons and new design as the current app.
- Recorded ElevenLabs voices for the fixed phrases, starting with Filipino.
- The microphone speaking check works in Chrome.

## Not in the first version

- Live chat with Agila and newly written stories. The built-in stories stay. The Talk tab is hidden.
- Moving progress over from the Claude version.
- Separate logins for children.

## Approaches

| Approach | Good | Bad |
|---|---|---|
| **Firebase (chosen)** | Google sign-in and database built in, free plan, microphone works | You must create the project |
| Google Apps Script | Familiar tool, progress in a Sheet | Awkward sign-in outside the church domain, microphone likely blocked |

## How it works

**App.** The current HTML, CSS and JavaScript, hosted on Firebase Hosting. Only the app folder is published, never these documents.

**Sign-in.** Firebase Authentication, Google only. A visitor can try lessons without signing in; progress then stays on that device. At the first sign-in, that device progress is merged into the account with the app's existing merge rule.

**Saving.** Cloud Firestore replaces the Claude database:

- `users/{uid}/profiles/{learner}`: one progress record per learner.
- `users/{uid}`: the learner list.
- `board/{uid}`: nickname and weekly points, only if the user turns the leaderboard on.

Security rules: a user can read and write only their own `users/{uid}`. Signed-in users can read the board and write only their own row.

**Children.** They stay as nicknames under a parent's or teacher's account. No names beyond the nickname, no child accounts.

**Voices.** One MP3 per phrase, recorded once and stored with the app. The player uses the recording when one exists and the device's voice when it does not. The Slow button plays the same file slower. No ElevenLabs key is ever in the app.

Two voices: Ate Ganda and Jepoy. Each learner picks one under **Me**; Ate Ganda is the default.

Filipino first: 66 phrases are 693 characters, about 700 credits per voice, 1,400 for both. The samples cost 89 credits each. You have roughly 398,000 credits left this month. Kids words and story lines come after the phrases.

**Errors.** If saving fails, the app keeps the progress on the device, says it is not synced, and retries when you next save.

## Testing

- Run against Firebase's local emulators first.
- Two test accounts: neither can read the other's progress.
- Sign out and in on a second device: progress returns.
- Every Filipino phrase has a recording that plays.

## Build order

1. You create the Firebase project and turn on Google sign-in (I will give the steps).
2. Copy the app into its own Firebase folder and remove the Claude-only parts.
3. Add sign-in and saving, with security rules and their tests.
4. Record the Filipino phrases in both voices. I will ask before downloading the files.
5. Publish, after you say so.
6. Other languages, once you are happy with Filipino.

## Not checked yet

- Current free-plan limits in the Firebase console.
- ElevenLabs support for Cebuano and Ilocano.
- A Filipino speaker has not judged the samples yet.
