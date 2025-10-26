
'use client';

import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { PlayCircle, PauseCircle } from 'lucide-react';
import Image from 'next/image';

interface HlsPlayerProps {
  src: string;
  thumbnailUrl: string;
  isPlaying: boolean;
  onPlay: () => void;
}

const HlsPlayer: React.FC<HlsPlayerProps> = ({
  src,
  thumbnailUrl,
  isPlaying,
  onPlay,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isEnded, setIsEnded] = useState(false);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const initializeHls = () => {
      if (Hls.isSupported()) {
        const hls = new Hls();
        hlsRef.current = hls;
        hls.loadSource(src);
        hls.attachMedia(videoElement);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          videoElement.play().catch(console.error);
        });
      } else if (videoElement.canPlayType('application/vnd.apple.mpegurl')) {
        videoElement.src = src;
        videoElement.play().catch(console.error);
      }
    };

    if (isPlaying) {
      initializeHls();
      setIsEnded(false);
      setIsPaused(false);
    } else {
      videoElement.pause();
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
      videoElement.removeAttribute('src');
      videoElement.load();
    }
    
    return () => {
        if (hlsRef.current) {
            hlsRef.current.destroy();
        }
    }
  }, [isPlaying, src]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPause = () => !video.ended && setIsPaused(true);
    const onPlay = () => setIsPaused(false);
    const onEnded = () => {
      setIsEnded(true);
      onPlay(); // This will actually trigger the parent to set activeVideo to null
    };

    video.addEventListener('pause', onPause);
    video.addEventListener('play', onPlay);
    video.addEventListener('ended', onEnded);

    return () => {
      video.removeEventListener('pause', onPause);
      video.removeEventListener('play', onPlay);
      video.removeEventListener('ended', onEnded);
    };
  }, [onPlay]);

  const showThumbnail = !isPlaying || isEnded;

  return (
    <div
      className="relative w-full h-full cursor-pointer"
      onClick={onPlay}
    >
      {showThumbnail && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <Image
            src={thumbnailUrl}
            alt="Video thumbnail"
            fill
            style={{ objectFit: 'cover' }}
            className="brightness-75"
            data-ai-hint="video thumbnail"
          />
          <PlayCircle className="w-20 h-20 text-white/80 hover:text-white transition-colors" />
        </div>
      )}
      {isPaused && !isEnded && (
        <div className="absolute inset-0 flex items-center justify-center z-10 opacity-0 hover:opacity-100 transition-opacity duration-300 bg-black/40">
          <PauseCircle className="w-20 h-20 text-white/80" />
        </div>
      )}
      <video
        ref={videoRef}
        className="w-full h-full"
        style={{ objectFit: 'cover' }}
        playsInline
        muted={false} 
      />
    </div>
  );
};

export default HlsPlayer;
