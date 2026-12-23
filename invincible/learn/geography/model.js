// Shared narration timing for Comets and Geminids.
export function lessonTimeline(recordings) {
 if (!Array.isArray(recordings) || !recordings.length) throw Error('Measured narration is required.');
 let start = 0;
 const ids = new Set();
 const beats = recordings.map(recording => {
  if (!recording.id || !Number.isFinite(recording.durationSeconds) || recording.durationSeconds <= 0) throw Error('A measured narration duration is missing.');
  if (ids.has(recording.id)) throw Error('Narration beat IDs must be unique.');
  ids.add(recording.id);
  const beat = {...recording, startSeconds: start}; start += recording.durationSeconds; return beat;
 });
 return {beats, duration: start, audioClips: beats.map(beat => ({id: beat.id, name: beat.title, role: 'voiceover', url: beat.url,
  startSeconds: beat.startSeconds, durationSeconds: beat.durationSeconds, sourceDurationSeconds: beat.durationSeconds + (beat.trimStart||0),
  trimStart: beat.trimStart||0, loop: false, gain: 1, fadeInSeconds: 0, fadeOutSeconds: 0}))};
}
export function beatAt(timeline, time) {
 return timeline.beats.filter(beat => beat.startSeconds <= time + 1e-6).at(-1) || timeline.beats[0];
}
