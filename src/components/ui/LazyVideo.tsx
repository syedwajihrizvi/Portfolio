import { useEffect, useRef, useState } from "react";
import type { VideoClip } from "../../data/projects";

interface Props {
  clips: VideoClip[];
  playbackRate?: number;
  className?: string;
}

/**
 * Muted autoplaying video that only plays while visible. Nothing is downloaded until it is
 * about to scroll into view. With several clips it plays them in sequence and shows dots to jump between them.
 */
function LazyVideo({ clips, playbackRate = 1, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [near, setNear] = useState(false);
  const multiple = clips.length > 1;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(video);
    // Start loading a little before the video is on screen.
    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        loader.disconnect();
      },
      { rootMargin: "300px 0px" },
    );
    loader.observe(video);
    return () => {
      observer.disconnect();
      loader.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.playbackRate = playbackRate;
    if (visible && near) video.play().catch(() => undefined);
    else video.pause();
  }, [visible, near, index, playbackRate]);

  return (
    <div className={`lazy-video ${className ?? ""}`}>
      <video
        ref={ref}
        key={clips[index].src}
        src={near ? clips[index].src : undefined}
        poster={near ? clips[index].poster : undefined}
        muted
        playsInline
        preload="metadata"
        loop={!multiple}
        onLoadedMetadata={(e) => (e.currentTarget.playbackRate = playbackRate)}
        onEnded={() => multiple && setIndex((i) => (i + 1) % clips.length)}
      />
      {multiple && (
        <div className="lazy-video__dots" role="tablist" aria-label="Choose clip">
          {clips.map(({ src }, i) => (
            <button
              key={src}
              role="tab"
              aria-selected={i === index}
              aria-label={`Clip ${i + 1}`}
              className={`lazy-video__dot ${i === index ? "is-active" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                setIndex(i);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default LazyVideo;
