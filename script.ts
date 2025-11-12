import { BasicPitch } from "@spotify/basic-pitch";

const fileInput = document.getElementById("fileInput") as HTMLInputElement;
const audioCtx = new AudioContext();

fileInput.addEventListener("change", async (e) => {
  const file = fileInput.files?.[0];
  if (!file) return;

  const arrayBuffer = await file.arrayBuffer();
  const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);

  console.log("Decoded audio buffer:", audioBuffer);

  // --- Example usage with your BasicPitch logic ---
  const frames: number[][] = [];
  const onsets: number[][] = [];
  const contours: number[][] = [];
  let pct = 0;

  const basicPitch = new BasicPitch(model);
  await basicPitch.evaluateModel(
    audioBuffer,
    (f, o, c) => {
      frames.push(...f);
      onsets.push(...o);
      contours.push(...c);
    },
    (p) => {
      pct = p;
      console.log(`Progress: ${Math.round(pct * 100)}%`);
    },
  );

  const notes = noteFramesToTime(
    addPitchBendsToNoteEvents(
      contours,
      outputToNotesPoly(frames, onsets, 0.25, 0.25, 5),
    ),
  );

  console.log("Notes:", notes);
});
