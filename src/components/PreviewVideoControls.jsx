export default function PreviewVideoControls({ playback, onPlay, videoId, className = "" }) {
  if (playback === "playing") return null;

  return (
    <>
      {playback !== "loading" && (
        <button
          type="button"
          className={`preview-video-play ${className}`.trim()}
          aria-label={playback === "error" ? "Retry preview" : "Play preview"}
          aria-controls={videoId}
          onClick={onPlay}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
        </button>
      )}
      {(playback === "loading" || playback === "error") && (
        <p className="preview-video-status" role="status">
          {playback === "loading" ? "Loading preview…" : "The preview couldn’t load. Try again."}
        </p>
      )}
    </>
  );
}
