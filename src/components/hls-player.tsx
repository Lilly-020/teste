
'use client';

import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { PlayCircle, PauseCircle } from 'lucide-react';

type PlayerState = 'looping' | 'playing' | 'paused';

interface HlsPlayerProps {
  src: string;
  isPlaying: boolean; // Is this the "active" video selected by the user?
  onPlay: () => void; // Function to set this as the active video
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
  const [playerState, setPlayerState] = useState<PlayerState>('looping');

  // Effect to initialize HLS.js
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

  // Effect to handle state changes (looping, playing, paused)
  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    // This effect runs when isPlaying prop changes or playerState changes
    if (isPlaying) {
      // This is the active video
      if (playerState === 'playing') {
        videoElement.loop = false;
        videoElement.muted = false;
        videoElement.play().catch(console.error);
      } else if (playerState === 'paused') {
        videoElement.pause();
      } else { // 'looping'
        // If it was just selected, change state to 'playing'
        setPlayerState('playing');
        videoElement.currentTime = 0; // Start from beginning
      }
    } else {
      // This is not the active video, so it should be in loop mode.
      setPlayerState('looping');
      videoElement.loop = true;
      videoElement.muted = true;
      if (isCurrentlyVisible) {
        videoElement.play().catch(console.error);
      } else {
        videoElement.pause();
      }
    }
  }, [isPlaying, playerState, isCurrentlyVisible, src]);
  
  // Effect to detect when the video ends
  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const handleVideoEnd = () => {
      // When video finishes, call onPlay to reset it to inactive (looping) state
      if (isPlaying) {
        onPlay();
      }
    };

    videoElement.addEventListener('ended', handleVideoEnd);
    return () => {
      videoElement.removeEventListener('ended', handleVideoEnd);
    };
  }, [isPlaying, onPlay]);


  const handlePlayerClick = () => {
    if (!isPlaying) {
      // If it's looping and user clicks, make it the active video.
      // The `onPlay` call will trigger the effect to set state to 'playing'.
      onPlay();
    } else {
      // If it's already the active video, toggle between playing and paused.
      setPlayerState(currentState => {
        const nextState = currentState === 'playing' ? 'paused' : 'playing';
        // If we're pausing, we also need to inform the parent.
        if (nextState === 'paused') {
            onPlay();
        }
        return nextState;
      });
    }
  };

  const showPlayOverlay = playerState === 'looping' || playerState === 'paused';
  const showHoverPauseIcon = playerState === 'playing';

  return (
    <div
      className="relative w-full h-full cursor-pointer bg-black"
      onClick={handlePlayerClick}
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
        src={src} // Add src here to help identify in page.tsx
      />
    </div>
  );
};

export default HlsPlayer;
