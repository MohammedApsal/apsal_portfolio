import { useId } from "react";
import { voiceRecordings, type VoiceRecording } from "@/lib/voice-recordings";
import "../../voice-recordings.css";

function RecordingCard({ recording }: { recording: VoiceRecording }) {
  const titleId = useId();
  const descriptionId = useId();
  const mediaPath = `/demos/${recording.id}`;

  return (
    <article id={recording.id} className="voice-recordings__card" aria-labelledby={titleId}>
      <header className="voice-recordings__card-intro">
        <h3 id={titleId}>{recording.title}</h3>
        <p className="voice-recordings__duration">{recording.durationLabel}</p>
        <p id={descriptionId} className="voice-recordings__description">
          {recording.description}
        </p>
      </header>
      <video
        className="voice-recordings__video"
        controls
        playsInline
        preload="metadata"
        poster={`${mediaPath}-poster.webp`}
        width={1280}
        height={720}
        aria-label={`${recording.title} — recorded Vapi browser test`}
        aria-describedby={descriptionId}
      >
        <source src={`${mediaPath}.mp4`} type="video/mp4" />
        <track
          kind="captions"
          src={`${mediaPath}-en.vtt`}
          srcLang="en"
          label="English captions"
          default
        />
        Your browser does not support embedded video.{" "}
        <a href={`${mediaPath}.mp4`}>Download this browser test</a>.
      </video>
      <div className="voice-recordings__footer">
        {recording.transcript.length > 0 && (
          <details className="voice-recordings__transcript">
            <summary>Read transcript</summary>
            <div>
              {recording.transcript.map((line, lineIndex) => (
                <p key={`${recording.id}-${lineIndex}`}>
                  <strong>{line.speaker}: </strong>
                  {line.text}
                </p>
              ))}
            </div>
          </details>
        )}
        <a className="voice-recordings__download" href={`${mediaPath}.mp4`} download>
          Download video <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

export function VoiceRecordings() {
  const headingId = useId();

  return (
    <section className="voice-recordings" aria-labelledby={headingId}>
      <div className="voice-recordings__heading">
        <h2 id={headingId}>Watch the recorded browser tests</h2>
        <p>
          See how the AI assistant handled a booking and a rescheduling request. Both recordings
          include English captions and transcripts.
        </p>
      </div>
      <div className="voice-recordings__grid">
        {voiceRecordings.map((recording) => (
          <RecordingCard key={recording.id} recording={recording} />
        ))}
      </div>
      <p className="voice-recordings__limitation">
        Recorded on 18 October 2026. The videos were edited for privacy and readability. Vapi
        handled the browser calls and n8n coordinated the workflow. No telephone number or telephony
        provider is connected.
      </p>
    </section>
  );
}
