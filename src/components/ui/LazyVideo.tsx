import { useEffect, useRef, useState } from "react";

interface Props {
  sources: string[];
  playbackRate?: number;
  className?: string;
}

/**
 * Muted autoplaying video that only plays while visible. With several sources it plays
 * them in sequence and shows dots to jump between them.
 */
function LazyVideo({ sources, playbackRate = 1, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const multiple = sources.length > 1;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.playbackRate = playbackRate;
    if (visible) video.play().catch(() => undefined);
    else video.pause();
  }, [visible, index, playbackRate]);

  return (
    <div className={`lazy-video ${className ?? ""}`}>
      <video
        ref={ref}
        key={sources[index]}
        src={sources[index]}
        muted
        playsInline
        preload="metadata"
        loop={!multiple}
        onLoadedMetadata={(e) => (e.currentTarget.playbackRate = playbackRate)}
        onEnded={() => multiple && setIndex((i) => (i + 1) % sources.length)}
      />
      {multiple && (
        <div className="lazy-video__dots" role="tablist" aria-label="Choose clip">
          {sources.map((src, i) => (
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
