// components/YouTubeClickToPlay.jsx
import { useState, useCallback } from "react";

export default function YouTubeClickToPlay({
  videoId,
  thumbnail = "/images/sermons/latest-thumb.jpg",
  title = "Sermon Video",
  className = "",
}) {
  const [play, setPlay] = useState(false);
  const onPlay = useCallback(() => setPlay(true), []);

  return (
    <div className={`relative aspect-video rounded-xl overflow-hidden ring-1 ring-slate-200 ${className}`}>
      {!play ? (
        <>
          {/* Actual image instead of CSS background */}
          <img
            src={thumbnail}
            alt={`${title} thumbnail`}
            className="absolute inset-0 h-full w-full object-cover"
            loading="eager"
            onError={(e) => {
              console.warn("Thumbnail failed to load:", e.currentTarget.src);
            }}
          />
          <button
            type="button"
            onClick={onPlay}
            aria-label={`Play ${title}`}
            className="group absolute inset-0 w-full h-full cursor-pointer"
          >
            <span className="absolute inset-0 bg-black/20 transition group-hover:bg-black/30" />
            <span
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                         rounded-full px-5 py-3 text-white font-semibold
                         bg-black/60 backdrop-blur-sm shadow-lg
                         group-hover:bg-black/70"
            >
              Play
            </span>
          </button>
        </>
      ) : (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      )}
    </div>
  );
}
