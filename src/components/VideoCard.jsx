import { useId } from "react";
import PreviewVideoControls from "./PreviewVideoControls";
import usePreviewPlayback from "./usePreviewPlayback";

function PlaceholderVideo({ title, label }) {
  return (
    <div className="video-placeholder" aria-label={`${title} ${label}`}>
      <div className="video-placeholder__play" />
    </div>
  );
}

function LazyVideo({ videoUrl, posterUrl, title, label }) {
  const videoId = useId();
  const { hasBeenVisible, prefersReducedMotion, playback, playFromButton, videoProps } = usePreviewPlayback(videoUrl, 0.08);

  return (
    <>
      <video
        {...videoProps}
        id={videoId}
        className="card-video"
        controls={prefersReducedMotion && playback === "playing"}
        aria-label={`${title} ${label}`}
      />
      {posterUrl && playback !== "playing" && (
        <img className="card-video card-video__poster" src={posterUrl} alt="" loading="lazy" decoding="async" />
      )}
      {hasBeenVisible && (
        <PreviewVideoControls playback={playback} onPlay={playFromButton} videoId={videoId} />
      )}
    </>
  );
}

function MediaSlot({ videoUrl, imageUrl, posterUrl, title, label }) {
  if (imageUrl) {
    return (
      <img
        className="card-video"
        src={imageUrl}
        alt={`${title} ${label}`}
        loading="lazy"
        decoding="async"
      />
    );
  }

  if (!videoUrl) return <PlaceholderVideo title={title} label={label} />;

  return <LazyVideo videoUrl={videoUrl} posterUrl={posterUrl} title={title} label={label} />;
}

export default function VideoCard({ card, index }) {
  const ratioClass = card.ratio || "portrait";
  const beforeUrl = card.beforeVideoUrl || "";
  const afterUrl = card.afterVideoUrl || card.videoUrl || "";
  const beforeImageUrl = card.beforeImageUrl || "";
  const afterImageUrl = card.afterImageUrl || card.imageUrl || "";
  const beforeCompareLabel = card.beforeCompareLabel || "Before";
  const afterCompareLabel = card.afterCompareLabel || "After";

  return (
    <article
      className={`video-card video-card--${ratioClass}`}
      aria-labelledby={`showcase-card-${index}`}
    >
      <div className="compare-grid video-card__compare">
        <div className="compare-column">
          <span className="compare-label">{beforeCompareLabel}</span>
          <div className="video-card__slot video-card__slot--before">
            <MediaSlot
              videoUrl={beforeUrl}
              imageUrl={beforeImageUrl}
              posterUrl={card.beforePosterUrl}
              title={card.title}
              label="before"
            />
          </div>
        </div>

        <div className="compare-column">
          <span className="compare-label compare-label--accent">{afterCompareLabel}</span>
          <div className="video-card__slot video-card__slot--after">
            <MediaSlot
              videoUrl={afterUrl}
              imageUrl={afterImageUrl}
              posterUrl={card.afterPosterUrl}
              title={card.title}
              label="after"
            />
          </div>
        </div>
      </div>

      <div className="video-card__meta">
        <span className="video-card__category">{card.label}</span>
        <h3 id={`showcase-card-${index}`}>{card.title}</h3>
        <span className="video-card__arrow" aria-hidden="true">↗</span>
      </div>
    </article>
  );
}
