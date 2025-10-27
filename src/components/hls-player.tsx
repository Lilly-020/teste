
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
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    if (Hls.isSupported()) {
      const hls = new Hls();
      hlsRef.current = hls;
      hls.loadSource(src);
      hls.attachMedia(videoElement);
    } else if (videoElement.canPlayType('application/vnd.apple.mpegurl')) {
      videoElement.src = src;
    }
  }, [src]);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const handleVideoEnd = () => {
      if (isPlaying) {
        onPlay(); // Toggles isPlaying to false, returns to loop
      }
    };

    videoElement.addEventListener('ended', handleVideoEnd);
    return () => {
      videoElement.removeEventListener('ended', handleVideoEnd);
    };
  }, [isPlaying, onPlay]);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    if (isPlaying && !isPaused && isCurrentlyVisible) {
      // Play with sound
      videoElement.loop = false;
      videoElement.muted = false;
      if (videoElement.currentTime > 0) {
        videoElement.play().catch(console.error);
      } else {
        videoElement.currentTime = 0;
        videoElement.play().catch(console.error);
      }
    } else if (isPaused) {
      // Manually paused by user
      videoElement.pause();
    } else {
      // Default state: looping thumbnail
      setIsPaused(false);
      videoElement.loop = true;
      videoElement.muted = true;
      if (isCurrentlyVisible) {
        videoElement.play().catch(console.error);
      } else {
        videoElement.pause();
      }
    }
  }, [isPlaying, isPaused, isCurrentlyVisible, src]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      // If it's playing, toggle the paused state
      setIsPaused(current => !current);
    } else {
      // If it's not playing (in loop mode), start playing with sound
      setIsPaused(false);
      onPlay();
    }
  };
  
  const showPlayOverlay = !isPlaying || isPaused;
  const showHoverPauseIcon = isPlaying && !isPaused;

  return (
    <div
      className="relative w-full h-full cursor-pointer bg-black"
      onClick={handleTogglePlay}
    >
      {showPlayOverlay && (
        <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/30">
          <PlayCircle className="w-20 h-20 text-white/80 hover:text-white transition-colors" />
        </div>
      )}
      {showHoverPauseIcon && (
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
