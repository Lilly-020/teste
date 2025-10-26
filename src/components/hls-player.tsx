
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
  const [isPaused, setIsPaused] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const [isReady, setIsReady] = useState(false);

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
        videoElement.play().catch(() => {});
      });
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        setIsReady(true);
        videoElement.pause();
        videoElement.muted = false;
        videoElement.currentTime = 0;
        if (isPlaying) {
          videoElement.play().catch(console.error);
        }
      });
    } else if (videoElement.canPlayType('application/vnd.apple.mpegurl')) {
      videoElement.src = src;
      videoElement.addEventListener('loadedmetadata', () => {
        setIsReady(true);
        if (isPlaying) {
          videoElement.play().catch(console.error);
        }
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
      setIsEnded(false);
      setIsPaused(false);
      videoElement.play().catch(console.error);
    } else {
      videoElement.pause();
      videoElement.currentTime = 0;
    }
  }, [isPlaying]);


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

  const showThumbnailOverlay = !isPlaying || isEnded;

  return (
    <div
      className="relative w-full h-full cursor-pointer bg-black"
      onClick={onPlay}
    >
      {showThumbnailOverlay && (
        <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/30">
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
        className={`w-full h-full transition-opacity duration-300 ${isReady ? 'opacity-100' : 'opacity-0'}`}
        style={{ objectFit: 'cover' }}
        playsInline
        muted={false} 
      />
    </div>
  );
};

export default HlsPlayer;
