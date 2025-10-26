'use client';

import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { PlayCircle } from 'lucide-react';
import Image from 'next/image';

interface HlsPlayerProps {
  src: string;
  thumbnailUrl: string;
}

const HlsPlayer: React.FC<HlsPlayerProps> = ({ src, thumbnailUrl }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let hls: Hls | null = null;
    const videoElement = videoRef.current;

    if (videoElement && isPlaying) {
      if (Hls.isSupported()) {
        hls = new Hls();
        hls.loadSource(src);
        hls.attachMedia(videoElement);
        videoElement.play();
      } else if (videoElement.canPlayType('application/vnd.apple.mpegurl')) {
        videoElement.src = src;
        videoElement.addEventListener('loadedmetadata', () => {
          videoElement.play();
        });
      }
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [src, isPlaying]);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  return (
    <div className="relative w-full h-full cursor-pointer" onClick={handlePlay}>
      {!isPlaying && (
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
      <video
        ref={videoRef}
        className="w-full h-full"
        style={{ objectFit: 'cover' }}
        playsInline
        muted // Muted is often required for autoplay policies
      />
    </div>
  );
};

export default HlsPlayer;
