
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
  const [isPausedByUser, setIsPausedByUser] = useState(false);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    if (Hls.isSupported()) {
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }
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
    
    // Reset pause state when isPlaying changes from parent
    if (isPlaying) {
      setIsPausedByUser(false);
    }
    
    if (isPlaying && !isPausedByUser) {
      // Play with sound
      videoElement.loop = false;
      videoElement.muted = false;
      if (videoElement.currentTime === 0) {
        // Only reset time if we're starting fresh
        videoElement.currentTime = 0;
      }
      videoElement.play().catch(console.error);
    } else if (isPlaying && isPausedByUser) {
        // Paused by user
        videoElement.pause();
    } else {
      // Default state: looping thumbnail (isPlaying is false)
      setIsPausedByUser(false);
      videoElement.loop = true;
      videoElement.muted = true;
      if (isCurrentlyVisible) {
        videoElement.play().catch(console.error);
      } else {
        videoElement.pause();
      }
    }
  }, [isPlaying, isPausedByUser, isCurrentlyVisible, src]);


  const handleTogglePlay = () => {
    if (!isPlaying) {
      // If in loop mode, trigger main play
      onPlay();
    } else {
      // If already playing, toggle pause state
      setIsPausedByUser(current => !current);
    }
  };
  
  const showPlayOverlay = !isPlaying || isPausedByUser;
  const showHoverPauseIcon = isPlaying && !isPausedByUser;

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
