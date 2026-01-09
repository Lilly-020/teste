
'use client';

import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';
import HlsPlayer from '@/components/hls-player';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay"
import { useIsMobile } from '@/hooks/use-mobile';


const hlsVideos = [
  {
    url: 'https://stream.cakto.com.br/dbae0c2c-f91a-41c6-a4d1-92e7c7e36871/1080p/video.m3u8',
  },
  {
    url: 'https://stream.cakto.com.br/b82d196b-4867-4f75-b9a1-b41405280abc/1080p/video.m3u8',
  },
  {
    url: 'https://stream.cakto.com.br/ec35484b-fcd5-4c7c-8a29-12888b98acb3/1080p/video.m3u8',
  },
];


export default function Home() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const isMobile = useIsMobile();
  const [carouselApi, setCarouselApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const autoplayPlugin = useRef(
    Autoplay({ delay: 1700, stopOnInteraction: true })
  );


  const handlePlay = (videoUrl: string) => {
    setActiveVideo(current => {
      // If the currently active video is clicked again, we want to pause it.
      // But instead of setting it to null, we just change the state of the active video
      // The HLSPlayer component will handle the pause logic.
      // For a new video, we set it as active.
      if (current === videoUrl) {
          // This logic is now handled inside HlsPlayer, so just toggle active state
          return null;
      }
      return videoUrl;
  });
  };

  useEffect(() => {
    if (!carouselApi) {
      return
    }

    const onSelect = () => {
      setCurrent(carouselApi.selectedScrollSnap());
      // Stop any playing video when carousel changes
      setActiveVideo(null); 
    };
    
    carouselApi.on("select", onSelect);

    return () => {
      carouselApi.off("select", onSelect);
    };
  }, [carouselApi])


  const scrollTo = useCallback(
    (index: number) => carouselApi?.scrollTo(index),
    [carouselApi]
  );

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section id="work" className="relative overflow-hidden text-center py-24 sm:py-32 lg:pb-16 lg:pt-40 animate-in fade-in duration-1000">
          <div
            aria-hidden="true"
            className="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-20"
          >
            <div className="blur-[106px] h-56 bg-gradient-to-br from-primary to-purple-400" />
            <div className="blur-[106px] h-32 bg-gradient-to-r from-accent to-purple-300" />
          </div>
          <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
              Emanuel Victor
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Editor de vídeo especialista em After Effects e Motion Design, focado em criar narrativas visuais dinâmicas que comunicam e engajam.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild>
                <a href="#work-videos">Conheça meu trabalho</a>
              </Button>
            </div>
            
            <div className="text-center mt-24 flex flex-col items-center animate-in fade-in-0 slide-in-from-bottom-10 duration-1000 delay-300">
            {isMobile ? (
                <div className="flex flex-col items-center gap-4">
                   <h2 className="text-3xl font-bold font-headline mb-2 animate-pulse text-foreground">
                      Explore Alguns Projetos
                  </h2>
                  <ArrowDown className="h-8 w-8 text-primary animate-bounce" />
                </div>
            ) : (
                <div className="flex flex-col items-center gap-4 px-4">
                    <h2 className="text-4xl font-bold font-headline mb-4">
                      Alguns dos meus +10.000 projetos
                      <span className="block text-lg text-muted-foreground font-normal mt-2">
                        Ao longo de 6 anos de experiência, tive o prazer de colaborar com diversas marcas e criadores.
                        <br />
                        Aqui está uma pequena amostra do meu trabalho.
                      </span>
                    </h2>
                    <ArrowDown className="h-8 w-8 text-primary animate-bounce mt-4" />
                </div>
            )}
            </div>
          </div>
        </section>

        <section
          id="work-videos"
          className="py-16 sm:py-24 animate-in fade-in-0 slide-in-from-bottom-10 duration-1000 delay-300"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {isMobile ? (
              <div>
                <Carousel
                  setApi={setCarouselApi}
                  opts={{
                    align: 'center',
                    loop: true,
                  }}
                  plugins={[autoplayPlugin.current]}
                  className="w-full max-w-lg mx-auto"
                >
                  <CarouselContent>
                    {hlsVideos.map((video, index) => (
                      <CarouselItem key={index}>
                         <div
                          className="aspect-[9/16] rounded-xl overflow-hidden shadow-2xl shadow-primary/20 bg-black"
                        >
                          <HlsPlayer
                            src={video.url}
                            isPlaying={activeVideo === video.url}
                            onPlay={() => handlePlay(video.url)}
                            isCurrentlyVisible={current === index}
                          />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
                <div className="py-2 flex justify-center items-center gap-2">
                  {hlsVideos.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => scrollTo(i)}
                      className={`rounded-full transition-all duration-300 ${
                        i === current
                          ? 'h-3 w-3 bg-primary'
                          : 'h-2 w-2 bg-primary/30'
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {hlsVideos.map((video) => (
                  <div
                    key={video.url}
                    className="aspect-[9/16] rounded-xl overflow-hidden shadow-2xl shadow-primary/20 transform hover:scale-105 transition-transform duration-300 bg-black"
                  >
                    <HlsPlayer
                      src={video.url}
                      isPlaying={activeVideo === video.url}
                      onPlay={() => handlePlay(video.url)}
                      isCurrentlyVisible={true}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
