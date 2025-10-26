'use client';

import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { PlayCircle, PauseCircle } from 'lucide-react';
import Image from 'next/image';

interface HlsPlayerProps {
  src: string;
  thumbnailUrl: string;
}

type PlayerState = 'idle' | 'playing' | 'paused' | 'ended';

const HlsPlayer: React.FC<HlsPlayerProps> = ({ src, thumbnailUrl }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [playerState, setPlayerState] = useState<PlayerState>('idle');

  const initializePlayer = () => {
    if (playerState !== 'idle' || !videoRef.current) return;

    const videoElement = videoRef.current;
    if (Hls.isSupported()) {
      const hls = new Hls();
      hlsRef.current = hls;
      hls.loadSource(src);
      hls.attachMedia(videoElement);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        videoElement.play().catch(console.error);
        setPlayerState('playing');
      });
    } else if (videoElement.canPlayType('application/vnd.apple.mpegurl')) {
      videoElement.src = src;
      videoElement.addEventListener('loadedmetadata', () => {
        videoElement.play().catch(console.error);
        setPlayerState('playing');
      });
    }
  };

  const handleTogglePlay = () => {
    if (!videoRef.current) return;

    switch (playerState) {
      case 'idle':
      case 'ended':
        initializePlayer();
        break;
      case 'playing':
        videoRef.current.pause();
        break;
      case 'paused':
        videoRef.current.play().catch(console.error);
        break;
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => setPlayerState('playing');
    const onPause = () => setPlayerState('paused');
    const onEnded = () => setPlayerState('ended');

    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    video.addEventListener('ended', onEnded);

    return () => {
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
      video.removeEventListener('ended', onEnded);
    };
  }, []);

  useEffect(() => {
    // Cleanup HLS instance on component unmount
    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }
    };
  }, []);
  
  const showThumbnail = playerState === 'idle' || playerState === 'ended';

  return (
    <div
      className="relative w-full h-full cursor-pointer"
      onClick={handleTogglePlay}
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
      {playerState === 'paused' && (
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
