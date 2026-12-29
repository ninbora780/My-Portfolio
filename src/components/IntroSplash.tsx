"use client";

import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useSyncExternalStore,
} from "react";

export interface IntroSplashProps {
  /**
   * Path to the video file.
   * Default: "/assets/Framebysia_pinterest.mp4"
   */
  src?: string;
  /**
   * Optional poster image (first frame) to avoid any blank flash before playback.
   * Default: "/assets/Framebysia_pinterest_poster.jpg"
   */
  poster?: string;
  /**
   * Exact video playback duration in milliseconds before fade-out begins.
   * Default: 2000 (2.0s)
   */
  duration?: number;
  /**
   * Duration of the exit fade-out transition in milliseconds.
   * Default: 400 (400ms)
   */
  fadeMs?: number;
  /**
   * Master flag to enable or disable the intro splash.
   * Default: true
   */
  enabled?: boolean;
  /**
   * Session storage key used to ensure the splash only plays once per session.
   * Default: "has_seen_intro_splash"
   */
  sessionKey?: string;
  /**
   * Max time (in ms) to wait for video to load and start playing before skipping.
   * Prevents leaving the user stuck on a black screen if network stalls or autoplay is blocked.
   * Default: 3000 (3 seconds)
   */
  fallbackTimeoutMs?: number;
  /**
   * Optional callback invoked when the intro splash has fully completed and unmounted.
   */
  onComplete?: () => void;
}

const noopSubscribe = () => () => {};

export function IntroSplash({
  src = "/assets/Framebysia_pinterest.mp4",
  poster = "/assets/Framebysia_pinterest_poster.jpg",
  duration = 1500,
  fadeMs = 400,
  enabled = true,
  sessionKey = "has_seen_intro_splash",
  fallbackTimeoutMs = 3000,
  onComplete,
}: IntroSplashProps) {
  // Check if this session has already seen the splash or prefers reduced motion
  const isAlreadySeen = useSyncExternalStore(
    noopSubscribe,
    () => {
      try {
        if (typeof window === "undefined") return false;
        const hasSession = sessionStorage.getItem(sessionKey) === "true";
        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        return hasSession || prefersReducedMotion;
      } catch {
        return false;
      }
    },
    () => false // Server snapshot
  );

  const [isDismissed, setIsDismissed] = useState(false);
  const [isFading, setIsFading] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const playbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isEndingRef = useRef(false);
  const originalOverflowRef = useRef<string>("");

  // Dismiss immediately or with quick fade (used for errors/fallback)
  const dismiss = useCallback(
    (immediate: boolean = false) => {
      if (isEndingRef.current) return;
      isEndingRef.current = true;

      // Clear all active timers
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
      if (playbackTimerRef.current) clearTimeout(playbackTimerRef.current);

      if (videoRef.current) {
        try {
          videoRef.current.pause();
        } catch {
          // ignore
        }
      }

      // Restore body scrolling immediately
      if (typeof document !== "undefined") {
        document.body.style.overflow = originalOverflowRef.current;
      }

      if (immediate) {
        setIsDismissed(true);
        onComplete?.();
      } else {
        setIsFading(true);
        fadeTimerRef.current = setTimeout(() => {
          setIsDismissed(true);
          onComplete?.();
        }, fadeMs);
      }
    },
    [fadeMs, onComplete]
  );

  // Normal exit: stop at exactly 2.0s, freeze video, and fade out over fadeMs
  const endPlayback = useCallback(() => {
    if (isEndingRef.current) return;
    isEndingRef.current = true;

    if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
    if (playbackTimerRef.current) clearTimeout(playbackTimerRef.current);

    // Pause video immediately so frames past 2.0s are never displayed
    if (videoRef.current) {
      try {
        videoRef.current.pause();
        if (videoRef.current.currentTime > duration / 1000) {
          videoRef.current.currentTime = duration / 1000;
        }
      } catch {
        // ignore
      }
    }

    // Trigger fade-out transition
    setIsFading(true);

    fadeTimerRef.current = setTimeout(() => {
      if (typeof document !== "undefined") {
        document.body.style.overflow = originalOverflowRef.current;
      }
      setIsDismissed(true);
      onComplete?.();
    }, fadeMs);
  }, [duration, fadeMs, onComplete]);

  // Handle when video actually starts rendering playback
  const handlePlaying = useCallback(() => {
    if (isEndingRef.current) return;

    // Real playback has started: clear the fallback timeout
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }

    // Start the strict duration timer (e.g. 2000ms)
    if (!playbackTimerRef.current) {
      playbackTimerRef.current = setTimeout(() => {
        endPlayback();
      }, duration);
    }
  }, [duration, endPlayback]);

  // Monitor playback time to ensure video NEVER passes the 2.0s mark
  const handleTimeUpdate = useCallback(() => {
    if (isEndingRef.current || !videoRef.current) return;

    const maxSeconds = duration / 1000;
    if (videoRef.current.currentTime >= maxSeconds) {
      endPlayback();
    }
  }, [duration, endPlayback]);

  // If video encounters an error, don't leave user stuck on black screen
  const handleError = useCallback(() => {
    console.warn("IntroSplash: Video failed to load or encountered an error. Skipping splash.");
    dismiss(true);
  }, [dismiss]);

  // Initial client setup: lock scroll, mark session, and initiate playback
  useEffect(() => {
    if (!enabled || isAlreadySeen) {
      return;
    }

    // 1. Mark session as seen immediately
    try {
      sessionStorage.setItem(sessionKey, "true");
    } catch {
      // Storage access might be restricted; continue gracefully
    }

    // 2. Lock body scroll so app is not scrollable while splash plays
    originalOverflowRef.current = document.body.style.overflow || "";
    document.body.style.overflow = "hidden";

    // 3. Fallback timer: if video fails to play within fallbackTimeoutMs (3s), skip splash
    fallbackTimerRef.current = setTimeout(() => {
      console.warn("IntroSplash: Playback fallback timeout reached. Skipping splash.");
      dismiss();
    }, fallbackTimeoutMs);

    // 4. Ensure muted & attempt autoplay
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      video.currentTime = 0;

      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn("IntroSplash: Autoplay was blocked by the browser. Skipping splash.", err);
          dismiss(true);
        });
      }
    }

    // Cleanup on unmount
    return () => {
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
      if (playbackTimerRef.current) clearTimeout(playbackTimerRef.current);
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
      if (typeof document !== "undefined") {
        document.body.style.overflow = originalOverflowRef.current;
      }
    };
  }, [enabled, isAlreadySeen, sessionKey, fallbackTimeoutMs, dismiss]);

  // If disabled by prop, already seen in this session, or dismissed, remove from DOM
  if (!enabled || isAlreadySeen || isDismissed) {
    return null;
  }

  return (
    <>
      {/* Inline anti-flicker script to prevent any white/black flash on repeat visits before React hydrates */}
      <script
        id="intro-splash-anti-flicker"
        dangerouslySetInnerHTML={{
          __html: `
            try {
              if (sessionStorage.getItem('${sessionKey}') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                document.documentElement.classList.add('intro-splash-skip');
              }
            } catch(e) {}
          `,
        }}
      />
      <style>{`
        html.intro-splash-skip #intro-splash {
          display: none !important;
        }
      `}</style>

      {/* Full-screen splash overlay */}
      <div
        id="intro-splash"
        aria-hidden="true"
        className="fixed inset-0 z-[99999] flex items-center justify-center bg-black select-none pointer-events-auto overflow-hidden"
        style={{
          width: "100vw",
          height: "100dvh",
          backgroundColor: "#000000",
          opacity: isFading ? 0 : 1,
          transition: `opacity ${fadeMs}ms cubic-bezier(0.4, 0, 0.2, 1)`,
          pointerEvents: isFading ? "none" : "auto",
        }}
      >
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay
          muted
          playsInline
          preload="auto"
          controls={false}
          disablePictureInPicture
          tabIndex={-1}
          className="w-full h-full object-cover object-center bg-black"
          style={{
            objectFit: "cover",
            objectPosition: "center",
            backgroundColor: "#000000",
          }}
          onPlaying={handlePlaying}
          onTimeUpdate={handleTimeUpdate}
          onError={handleError}
        />
      </div>
    </>
  );
}

export default IntroSplash;
