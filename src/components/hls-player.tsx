
'use client';

import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { PlayCircle, PauseCircle } from 'lucide-react';

interface HlsPlayerProps {
  src: string;
  isPlaying: boolean;
  onPlay: () => void;
  isCurrentlyVisible: boolean;
}

const HlsPlayer: React.FC<HlsPlayerProps> = ({
  src,
  isPlaying,
  onPlay,
  isCurrentlyVisible,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const setupHls = () => {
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
    };

    setupHls();
    
    const handleEnded = () => setIsFinished(true);
    videoElement.addEventListener('ended', handleEnded);

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }
      videoElement.removeEventListener('ended', handleEnded);
    };
  }, [src]);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    // This effect handles the state when a video is not the main one being played.
    // Or when it's not visible in the carousel.
    if (!isPlaying && isCurrentlyVisible) {
      videoElement.muted = true;
      videoElement.loop = true;
      setIsFinished(false);
      videoElement.play().catch(console.error);
    } else if (!isCurrentlyVisible) {
      videoElement.pause();
    }
  }, [isPlaying, isCurrentlyVisible]);


  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    if (isPlaying) {
      setIsFinished(false);
      videoElement.loop = false;
      videoElement.muted = false;
      videoElement.currentTime = 0;
      videoElement.play().catch(console.error);
    } else {
       if (isCurrentlyVisible) {
        videoElement.muted = true;
        videoElement.loop = true;
        videoElement.play().catch(console.error);
      }
    }
  }, [isPlaying, isCurrentlyVisible]);


  const handleMainClick = () => {
    if (isFinished) {
      setIsFinished(false);
      onPlay();
    } else {
      onPlay();
    }
  }

  const showOverlay = !isPlaying || isFinished;
  const showPauseIcon = isPlaying && !isFinished;

  return (
    <div
      className="relative w-full h-full cursor-pointer bg-black"
      onClick={handleMainClick}
    >
      {showOverlay && (
        <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/30">
          <PlayCircle className="w-20 h-20 text-white/80 hover:text-white transition-colors" />
        </div>
      )}
      {showPauseIcon && (
         <div className="absolute inset-0 flex items-center justify-center z-10 bg-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
          <PauseCircle className="w-20 h-20 text-white/80" />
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
