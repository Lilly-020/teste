
'use client';

import { useState, useCallback, useEffect } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, ArrowDown } from 'lucide-react';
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

const packages = [
  {
    name: 'Starter Pack',
    description: 'Perfect for getting started.',
    videos: 2,
    price: 197,
    pricePerVideo: 98.5,
    features: [
      '2 High-Quality Motion Videos',
      'Up to 15 seconds each',
      '2 Revision Rounds',
      'Standard Delivery',
    ],
    popular: false,
    purchaseLink: '#',
  },
  {
    name: 'Pro Pack',
    description: 'Our most popular offering.',
    videos: 4,
    price: 297,
    pricePerVideo: 74.25,
    features: [
      '4 High-Quality Motion Videos',
      'Up to 30 seconds each',
      '4 Revision Rounds',
      'Express Delivery',
      'Source Files Included',
    ],
    popular: true,
    purchaseLink: '#',
  },
  {
    name: 'Ultimate Pack',
    description: 'For large projects and agencies.',
    videos: 6,
    price: 397,
    pricePerVideo: 66.17,
    features: [
      '6 High-Quality Motion Videos',
      'Up to 60 seconds each',
      'Unlimited Revisions',
      'Priority Support',
      'Source Files Included',
    ],
    popular: false,
    purchaseLink: '#',
  },
];

export default function Home() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const isMobile = useIsMobile();
  const [carouselApi, setCarouselApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [autoplayPlugin, setAutoplayPlugin] = useState(() => Autoplay({ delay: 1700, stopOnInteraction: false }));
  
  const [isInteracting, setIsInteracting] = useState(false);
  const [wasVideoActiveOnInteractionStart, setWasVideoActiveOnInteractionStart] = useState(false);
  
  const handlePlay = (videoUrl: string) => {
    setActiveVideo(current => {
      const newActiveVideo = current === videoUrl ? null : videoUrl;
      if (newActiveVideo) {
        autoplayPlugin.stop();
      } else {
        // This is called when video ends, so restart autoplay
        autoplayPlugin.play();
      }
      return newActiveVideo;
    });
  };

  useEffect(() => {
    if (!carouselApi) {
      return
    }

    const onPointerDown = () => {
      setIsInteracting(true);
      if (activeVideo) {
          setWasVideoActiveOnInteractionStart(true);
          autoplayPlugin.stop();
      }
    };

    const onPointerUp = () => {
        setIsInteracting(false);
        // If the user was dragging while a video was playing, stop it and restart autoplay.
        if (wasVideoActiveOnInteractionStart) {
            setActiveVideo(null);
            autoplayPlugin.play();
        }
        setWasVideoActiveOnInteractionStart(false);
    };
    
    const onSelect = () => {
      setCurrent(carouselApi.selectedScrollSnap());
    };

    carouselApi.on("select", onSelect);
    carouselApi.on("pointerDown", onPointerDown);
    carouselApi.on("pointerUp", onPointerUp);


    return () => {
      carouselApi.off("select", onSelect);
      carouselApi.off("pointerDown", onPointerDown);
      carouselApi.off("pointerUp", onPointerUp);
    }
  }, [carouselApi, autoplayPlugin, activeVideo, wasVideoActiveOnInteractionStart])


  const scrollTo = useCallback(
    (index: number) => carouselApi?.scrollTo(index),
    [carouselApi]
  );

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden text-center py-24 sm:py-32 lg:py-40 animate-in fade-in duration-1000">
          <div
            aria-hidden="true"
            className="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-20"
          >
            <div className="blur-[106px] h-56 bg-gradient-to-br from-primary to-purple-400" />
            <div className="blur-[106px] h-32 bg-gradient-to-r from-accent to-purple-300" />
          </div>
          <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
              MotionVerse
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Breathing life into your brand with captivating motion design and
              stunning visual effects.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild>
                <a href="#packages">View Packages</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#work">See Our Work</a>
              </Button>
            </div>
          </div>
        </section>

        <section
          id="work"
          className="py-16 sm:py-24 animate-in fade-in-0 slide-in-from-bottom-10 duration-1000 delay-300"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 flex flex-col items-center">
            {isMobile ? (
                 <h2 className="text-4xl font-bold font-headline mb-4 relative inline-block">
                    <span className="animate-pulse bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[200%_auto]">
                        Nossos Projetos
                    </span>
                </h2>
            ) : (
                <div className="px-4">
                    <h2 className="text-3xl sm:text-4xl font-bold font-headline mb-4">
                        Conheça
                        <br />
                        Nossos
                        <br />
                        Projetos
                    </h2>
                    <p className="text-base sm:text-lg text-muted-foreground">
                        De startups a grandes corporações, damos vida
                        <br />a ideias com vídeos que engajam e convertem.
                        <br />
                        Veja como podemos impulsionar sua marca.
                    </p>
                    <div className="mt-6 flex justify-center">
                        <ArrowDown className="h-8 w-8 text-primary animate-bounce" />
                    </div>
                </div>
            )}
            </div>
            {isMobile ? (
              <div>
                <Carousel
                  setApi={setCarouselApi}
                  opts={{
                    align: 'center',
                    loop: true,
                  }}
                  plugins={[autoplayPlugin]}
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

        <section
          id="packages"
          className="py-16 sm:py-24 bg-card/50 animate-in fade-in-0 slide-in-from-bottom-10 duration-1000 delay-500"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-4 font-headline">
              Service Packages
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Choose the perfect package to elevate your content. The more you
              buy, the more you save!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
              {packages.map((pkg) => (
                <Card
                  key={pkg.name}
                  className={`relative flex flex-col h-full overflow-hidden ${
                    pkg.popular
                      ? 'border-primary ring-2 ring-primary shadow-lg shadow-primary/20'
                      : ''
                  }`}
                >
                  {pkg.popular && (
                    <Badge className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
                      Most Popular
                    </Badge>
                  )}
                  <CardHeader className="text-center pt-10">
                    <CardTitle className="text-2xl font-headline">
                      {pkg.name}
                    </CardTitle>
                    <p className="text-4xl font-bold pt-4">${pkg.price}</p>
                    <CardDescription>
                      {pkg.videos} videos at ${pkg.pricePerVideo.toFixed(2)}{' '}
                      each
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <ul className="space-y-3 text-sm">
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-center">
                          <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                          <span className="text-muted-foreground">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button
                      asChild
                      className="w-full"
                      variant={pkg.popular ? 'default' : 'outline'}
                    >
                      <a href={pkg.purchaseLink}>Purchase Now</a>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
