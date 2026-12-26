import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

// Relative loudness of 44 equal slices of the edited booking call.
const levels = [
  16, 12, 12, 15, 19, 18, 11, 16, 8, 10, 18, 12, 13, 15, 8, 12, 15, 14, 17, 11, 20, 11, 10, 10, 10,
  11, 9, 24, 16, 13, 11, 16, 11, 18, 14, 4, 4, 15, 19, 9, 14, 14, 13, 10,
];

function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

export function BookingSample() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [failed, setFailed] = useState(false);
  const duration = 67;

  async function togglePlayback() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    try {
      await player.play();
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setFailed(true);
    }
  }

  return (
    <div className="booking-sample" data-playing={playing}>
      <audio
        ref={audio}
        src="/demos/voice-booking.mp3"
        preload="none"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => setElapsed(event.currentTarget.currentTime)}
        onEnded={() => setElapsed(0)}
        onError={() => setFailed(true)}
      />
      {failed ? (
        <div role="alert">
          Audio unavailable.{" "}
          <a href="/projects/voice-assistant-project#voice-booking">Watch the booking demo</a>
        </div>
      ) : (
        <>
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={playing ? "Pause voice assistant demo" : "Play voice assistant demo"}
          >
            {playing ? (
              <Pause size={21} fill="currentColor" />
            ) : (
              <Play size={21} fill="currentColor" />
            )}
          </button>
          <div className="sample-content">
            <div className="sample-title">
              <strong>AI voice demo</strong>
              <span>{clock(Math.max(0, duration - Math.floor(elapsed)))}</span>
            </div>
            <div className="sample-track">
              <div aria-hidden="true">
                {levels.map((level, index) => (
                  <i
                    key={index}
                    style={{ height: level }}
                    data-played={index / levels.length < elapsed / duration}
                  />
                ))}
              </div>
              <input
                type="range"
                min={0}
                max={duration}
                step={0.1}
                value={Math.min(elapsed, duration)}
                aria-label="Seek in the recorded appointment booking demo"
                aria-valuetext={`${clock(Math.floor(elapsed))} of 1:07`}
                onChange={(event) => {
                  const time = event.target.valueAsNumber;
                  if (audio.current) audio.current.currentTime = time;
                  setElapsed(time);
                }}
              />
            </div>
          </div>
          <a href="/projects/voice-assistant-project#voice-booking" className="sample-transcript">
            Video and transcript
          </a>
        </>
      )}
    </div>
  );
}
