import { useCallback, useEffect, useRef, useState } from "react";

export default function usePreviewPlayback(videoUrl, minimumVisibleRatio) {
  const videoRef = useRef(null);
  const allowAutoplay = useRef(true);
  const manuallyStarted = useRef(false);
  const playbackAttempt = useRef(0);
  const [playback, setPlayback] = useState("paused");
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const playPreview = useCallback((fromButton = false) => {
    const video = videoRef.current;
    if (!video) return;
    if (fromButton) {
      allowAutoplay.current = true;
      manuallyStarted.current = true;
      setPlayback("loading");
    }

    const attempt = ++playbackAttempt.current;
    video.muted = true;
    // Safari can select the file directly when the video enters the viewport.
    if (video.getAttribute("src") !== videoUrl) video.src = videoUrl;
    else if (video.error) video.load();

    // Keep play() in the button's click handler when Safari requires a gesture.
    video.play().catch((error) => {
      if (attempt !== playbackAttempt.current) return;
      if (error.name === "AbortError") {
        setPlayback("paused");
        return;
      }
      allowAutoplay.current = false;
      setPlayback(!fromButton && error.name === "NotAllowedError" ? "paused" : "error");
    });
  }, [videoUrl]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isVisible = false;
    let playbackFrame = 0;

    const syncPlayback = () => {
      cancelAnimationFrame(playbackFrame);
      const shouldPlay = isVisible && !document.hidden && allowAutoplay.current
        && (!mediaQuery.matches || manuallyStarted.current);
      if (!shouldPlay) {
        if (!video.paused) {
          playbackAttempt.current++;
          video.pause();
          setPlayback((current) => current === "error" ? current : "paused");
        }
        return;
      }
      playbackFrame = requestAnimationFrame(() => {
        if (allowAutoplay.current && (video.paused || video.getAttribute("src") !== videoUrl)) playPreview();
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.intersectionRatio >= minimumVisibleRatio;
      if (isVisible) setHasBeenVisible(true);
      syncPlayback();
    }, { threshold: minimumVisibleRatio });
    observer.observe(video);

    const syncMotionPreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
      syncPlayback();
    };
    syncMotionPreference();
    mediaQuery.addEventListener?.("change", syncMotionPreference);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      playbackAttempt.current++;
      cancelAnimationFrame(playbackFrame);
      observer.disconnect();
      mediaQuery.removeEventListener?.("change", syncMotionPreference);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [minimumVisibleRatio, playPreview, videoUrl]);

  return {
    playback,
    hasBeenVisible,
    prefersReducedMotion,
    playFromButton: () => playPreview(true),
    videoProps: {
      ref: videoRef,
      muted: true,
      loop: true,
      playsInline: true,
      preload: "none",
      onPlaying(event) {
        if (!event.currentTarget.paused) setPlayback("playing");
      },
      onPause(event) {
        if (event.currentTarget.paused) setPlayback((current) => current === "error" ? current : "paused");
      },
      onError(event) {
        if (!event.currentTarget.error) return;
        playbackAttempt.current++;
        allowAutoplay.current = false;
        setPlayback("error");
      },
    },
  };
}
