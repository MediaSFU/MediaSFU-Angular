# Changelog

## 2.8.0 — 2026-11-29

- Requires `mediasfu-shared` 1.6.0.
- **Breakout room timers.** Hosts can give breakout rooms a length when starting them (the breakout modal: a timer choice before the start; while rooms run, the time left and **+5 min**). The server owns the deadline and ends the rooms itself. Participants see the time left next to their own room in the pagination, "Returning to the main room in 60 seconds" one minute before the end, and "Breakout rooms have ended: time is up" when the timer ends them. New exports: BreakoutTimerControlsComponent (app-breakout-timer-controls) and BreakoutCountdownComponent (app-breakout-countdown).
- **Participants open their own breakout room.** When rooms start, or a participant is moved while they run, their view goes to their room's page instead of staying on the main room. When rooms end, it returns to the first page. A reconnecting host gets their current room back.
- **The display type survives breakouts.** It is kept when the host starts rooms and restored when they end.
- **Room plans are checked with the server's reasons**, for example "ann is in both Room 1 and Room 2" or "Room 1 has more than 2 participants". An edit of running rooms may leave a room empty.
- Video quality tiers are matched in any case, so a "qnhd" room gets the QnHD frame rate, capture size and bitrate.

## 2.7.0 — 2026-11-12

- Requires `mediasfu-shared` 1.5.0 or later.
- **Joined from another tab or device.** When the same person joins the room again elsewhere, this window now shows "You joined from another tab or device." with a **Use this one** button instead of a generic disconnect, and never rejoins on its own. The disconnect that follows shows no extra alert and no redirect. **Use this one** reloads the page; to show your own UI, listen for the cancelable `mediasfu:session-replaced` window event and call `preventDefault()` (its `detail` has `message` and `useThisOne()`). All five room components (Generic, Broadcast, Chat, Conference, Webinar) handle it.
- **Rejoin after a reload.** The `CreateRoomOnMediaSFU` and `JoinRoomOnMediaSFU` services remember the room credential for this tab (24 hours, per room and name), so a reload rejoins as the same participant instead of failing with "Name is already taken".
- New exports from `mediasfu-shared`: `sessionReplaced`, `wasSessionReplaced`, `clearSessionReplaced`, `SESSION_REPLACED_MESSAGE`, `SESSION_REPLACED_EVENT`, `rememberRejoinCredential`, `readRejoinCredential`, `readRejoinCredentialAsync`, `forgetRejoinCredential`, `setRejoinCredentialStorage`, `createMemoryRejoinCredentialStorage`.

## 2.6.2 — 2026-10-30

- Requires `mediasfu-shared` 1.4.2 or later.
- **Background blur and virtual backgrounds on phones.** On phones held upright (Android Chrome, iOS Safari) the processed camera was sized from the track settings, which report landscape, so viewers saw the person stretched sideways. The processed video now follows the frames the camera actually delivers, including when the phone is turned. The segmentation model follows the frame shape.
- **Softer edges around the person.** The mask is smoothed and lightly feathered, and the blurred background is drawn in place rather than as an enlarged copy, which removes the hard outline around head and hands. Browsers without canvas `filter` support (some iOS Safari versions) now get a real blur instead of an unblurred background.

## 2.6.1 — 2026-10-27

- Requires `mediasfu-shared` 1.4.1 or later.
- **Camera bitrates are set by MediaSFU.** The `videoBitrateProfile` option added in 2.6.0 is removed; camera bitrates follow the room's quality tier. Apps that still pass it are unaffected: the value is ignored.

## 2.6.0 — 2026-10-27

- Requires `mediasfu-shared` 1.4.0 or later.
- **Leaner camera bitrates.** Rooms now use camera bitrates sized for webcam content at each tier's frame rate (HD 2.25×, FHD 3× the SD ladder instead of 4× and 8×). This lowers bandwidth and cost and holds up better on weak links.
- **Smarter language pickers.** The translation settings modal groups listener languages by measured quality (natural voice, captions with a basic voice, captions only) and marks speaker languages as supported, beta or not offered. Ratings follow the room's preset, or a custom `{ stt, llm, tts }` stack passed as `languageCapabilityStack`.
- **From `mediasfu-shared` 1.4.0:** HLS playback failover (`getHlsPlaybackCandidates`, `fallbackSources` on `attachPlayback`), and leaving a room no longer throws when the disconnect handler mutes a stream that is already gone.

## 2.5.2 — 2026-10-18

- **Readable names on camera-off tiles.** Grid tiles for members with no camera or microphone (mini cards) now show the member's `displayName`, like video and audio cards already do, falling back to the member name. A room creator who set a display name no longer appears to others as their user name.

## 2.5.1 — 2026-10-14

- Requires `mediasfu-shared` 1.3.2 or later.
- **Unmute in audio-only rooms.** The microphone could not be turned on in rooms created with `mediaType: "audio"` (it showed a camera message). Audio-only rooms now only block cameras.
- **Readable names.** Video and audio cards, participant lists and the join notice show a member's `displayName` when the room has one, falling back to the member name.
- **Waiting rooms for API rooms** through `mediasfu-shared`'s `joinRoomOnMediaSFU`: a guest waits until the host lets them in.
- New room-create options: `region` (`asia`, `europe`, `us`, `general`), `regionStrict` (refuse instead of placing the room in another region) and `waitRoom`. Servers that do not support them ignore them.

## 2.5.0 — 2026-10-09

- **Screen-share audio.** Sharing a tab or screen in a Chromium desktop browser now offers **Screen + audio** or **Screen only**. The audio is published as its own track, pauses and stops with the share, and never marks the sharer as speaking. Listeners hear it with a "*name* · Screen audio" card they can mute for themselves. Configure with the `screenAudioMode` (`ask`, `always`, `never`), `screenAudioEnabled` and `screenAudioPrompt` inputs on every room component, or `updateScreenAudioMode` / `updateScreenAudioEnabled` on the room parameters; new exports include `ScreenAudioPromptComponent`, `ScreenAudioPromptService`, `ScreenAudioPlayer`, `connectSendTransportScreenAudio`, `toggleScreenAudio` and `setScreenAudioVolume`. Media servers without screen-audio support keep video-only sharing.
- **Consumer backup preference.** When a busy consuming node has a connected backup, new streams are taken from the backup when it announces them within 1.5 seconds; otherwise from the busy node as before.
- **Clear connection errors.** Join pages explain why a room could not be joined (credentials refused, no meeting minutes, offline, server unreachable) instead of a generic message. `connectSocket` rejects with `MediaSocketConnectError` (`phase`, `elapsedMs`, `online`, `reason`, `stage`, `retryable`), and `describeMediaSocketError` returns a user-facing sentence. A refused credential is not retried in a loop, and network failures no longer count toward the join attempt limit.
- **No more silent microphones from a send-transport race.** When the microphone and camera start together (or a toggle overlaps a rejoin), only one send transport is created per connection; later requests wait for it and send their media on it. Previously the second request replaced the first on the media server and that participant's audio could be lost. Two produces of the same kind at the same moment now share one producer.
- Audio-only players are removed when their producer closes, so a rejoin never leaves a second player behind.
- Requires `mediasfu-shared` 1.3.0 or later.
- **A refused reconnect is final.** When a media server refuses a reconnect for good (the room ended, the credentials were replaced, no meeting minutes), the SDK closes that socket instead of letting Socket.IO retry it for as long as the page stays open. Temporary refusals still retry.

## 2.4.2 — 2026-09-30

- Include the compiled library, declarations, changelog, and public guides when publishing the Angular distributable.
- Disable camera simulcast automatically for chat and capacity-two rooms, with an explicit `simulcastOff` opt-out for larger rooms and an optional `roomCapacity` hint.
- Preserve full-resolution encoder limits in single-encoding mode and restore the original preset for later room updates.
- Remove the recording-only 20% camera bitrate and initial-bitrate uplift; screen-sharing and audio presets are unchanged.


## 2.4.0 — 2026-09-21

- Added person-aware background blur to the background modal.
- Uses the shared compositor and stable `"blur"` state so modal, hybrid, and headless integrations follow one virtual-background contract.
- Requires `mediasfu-shared` 1.2.3 or later for blur helpers and consume-socket lifecycle cleanup.

## 2.3.3 — 2026-09-16

- Requires `mediasfu-shared` 1.2.2 or later. That release reports the room layout to the recording service as soon as a recording starts, instead of waiting for the next participant or screen change.
