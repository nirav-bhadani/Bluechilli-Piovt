"use client";

import { useRef } from "react";

/**
 * Poster with a play button that opens the tour video in a dialog, as on the
 * live site. The video itself is streamed from pivot-group.uk (it is too large
 * to bundle) and only starts loading when the dialog opens.
 */
export function VideoTour({ src, poster, label }: { src: string; poster: string; label: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const open = () => {
    const video = videoRef.current;
    if (video && !video.getAttribute("src")) video.setAttribute("src", src);
    dialogRef.current?.showModal();
    video?.play().catch(() => {});
  };

  const stop = () => videoRef.current?.pause();

  return (
    <div className="video-wrap">
      <button type="button" className="video-trigger" aria-label={label} onClick={open}>
        <img
          decoding="async"
          width={768}
          height={512}
          src={poster}
          className="video-trigger__poster"
          alt=""
          loading="eager"
        />
        <svg
          className="video-trigger__play"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 64 64"
          width={64}
          height={64}
        >
          <path
            d="M22 16 L48 32 L22 48 Z"
            fill="#fff"
            stroke="#fff"
            strokeWidth="6"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <dialog
        ref={dialogRef}
        className="video-dialog"
        aria-label="Video tour"
        onClose={stop}
        onClick={(e) => {
          // A click on the backdrop lands on the dialog element itself.
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <button
          type="button"
          className="video-dialog__close"
          aria-label="Close video"
          onClick={() => dialogRef.current?.close()}
        >
          &times;
        </button>
        <video ref={videoRef} controls playsInline preload="none" />
      </dialog>
    </div>
  );
}
