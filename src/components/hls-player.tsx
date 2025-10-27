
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
  const [showOverlay, setShowOverlay] = useState(true);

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

    const handleVideoEnd = () => {
      // When the video ends, call onPlay which will toggle it off
      if (isPlaying) {
        onPlay();
      }
    };

    videoElement.addEventListener('ended', handleVideoEnd);

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }
      videoElement.removeEventListener('ended', handleVideoEnd);
    };
  }, [src, isPlaying, onPlay]);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    if (isPlaying && isCurrentlyVisible) {
      setShowOverlay(false);
      videoElement.loop = false;
      videoElement.muted = false;
      videoElement.currentTime = 0;
      videoElement.play().catch(console.error);
    } else {
      setShowOverlay(true);
      videoElement.loop = true;
      videoElement.muted = true;
      if (isCurrentlyVisible) {
        videoElement.play().catch(console.error);
      } else {
        videoElement.pause();
      }
    }
  }, [isPlaying, isCurrentlyVisible, src]);

  const handleTogglePlay = () => {
    onPlay();
  };
  
  const handlePause = () => {
    const videoElement = videoRef.current;
    if (videoElement) {
      if (isPlaying) {
        videoElement.pause();
        setShowOverlay(true); 
      }
    }
  }

  const handlePlay = () => {
    const videoElement = videoRef.current;
    if (videoElement) {
       if(!isPlaying) {
         onPlay();
       } else {
        videoElement.play().catch(console.error);
        setShowOverlay(false);
       }
    }
  }

  const showPauseIcon = isPlaying && !showOverlay;

  return (
    <div
      className="relative w-full h-full cursor-pointer bg-black"
      onClick={isPlaying ? handlePause : handlePlay}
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
