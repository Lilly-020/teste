
'use client';

import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { PlayCircle, PauseCircle } from 'lucide-react';

interface HlsPlayerProps {
  src: string;
  isPlaying: boolean;
  onPlay: () => void;
}

const HlsPlayer: React.FC<HlsPlayerProps> = ({
  src,
  isPlaying,
  onPlay,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    if (Hls.isSupported()) {
      const hls = new Hls();
      hlsRef.current = hls;
      hls.loadSource(src);
      hls.attachMedia(videoElement);
      hls.on(Hls.Events.MEDIA_ATTACHED, () => {
        videoElement.muted = true;
        videoElement.loop = true;
        videoElement.play().catch(() => {});
      });
    } else if (videoElement.canPlayType('application/vnd.apple.mpegurl')) {
      videoElement.src = src;
      videoElement.addEventListener('loadedmetadata', () => {
        videoElement.muted = true;
        videoElement.loop = true;
        videoElement.play().catch(() => {});
      });
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }
    };
  }, [src]);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    if (isPlaying) {
      videoElement.loop = false;
      videoElement.muted = false;
      videoElement.currentTime = 0;
      videoElement.play().catch(console.error);
    } else {
      videoElement.muted = true;
      videoElement.loop = true;
      videoElement.play().catch(console.error);
    }
  }, [isPlaying]);

  const showOverlay = !isPlaying;

  return (
    <div
      className="relative w-full h-full cursor-pointer bg-black"
      onClick={onPlay}
    >
      {showOverlay && (
        <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/30">
          <PlayCircle className="w-20 h-20 text-white/80 hover:text-white transition-colors" />
        </div>
      )}
      <video
        ref={videoRef}
        className="w-full h-full"
        style={{ objectFit: 'cover' }}
        playsInline
      />
    </div>
  );
};

export default HlsPlayer;
