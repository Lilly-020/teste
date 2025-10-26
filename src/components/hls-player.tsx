'use client';

import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { PlayCircle, PauseCircle } from 'lucide-react';
import Image from 'next/image';

interface HlsPlayerProps {
  src: string;
  thumbnailUrl: string;
}

const HlsPlayer: React.FC<HlsPlayerProps> = ({ src, thumbnailUrl }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const hlsRef = useRef<Hls | null>(null);

  const initializePlayer = () => {
    if (isInitialized || !videoRef.current) return;

    const videoElement = videoRef.current;
    if (Hls.isSupported()) {
      const hls = new Hls();
      hlsRef.current = hls;
      hls.loadSource(src);
      hls.attachMedia(videoElement);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        setIsInitialized(true);
        videoElement.play().catch(console.error);
      });
    } else if (videoElement.canPlayType('application/vnd.apple.mpegurl')) {
      videoElement.src = src;
      videoElement.addEventListener('loadedmetadata', () => {
        setIsInitialized(true);
        videoElement.play().catch(console.error);
      });
    }
  };

  const handleTogglePlay = () => {
    if (!videoRef.current) return;
    
    if (!isInitialized) {
      setIsPlaying(true);
      initializePlayer();
    } else {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(console.error);
      }
      setIsPlaying(!isPlaying);
    }
  };
  
  // Effect to handle state changes from external controls if any (e.g. media keys)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);

    return () => {
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
    };
  }, [isInitialized]);
  
  useEffect(() => {
    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }
    };
  }, []);

  const showOverlay = !isPlaying;

  return (
    <div className="relative w-full h-full cursor-pointer" onClick={handleTogglePlay}>
      {showOverlay && (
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
      {!showOverlay && (
         <div className="absolute inset-0 flex items-center justify-center z-10 opacity-0 hover:opacity-100 transition-opacity duration-300 bg-black/40">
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
