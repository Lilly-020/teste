
'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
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
import { CheckCircle, ArrowDown, Crown } from 'lucide-react';
import HlsPlayer from '@/components/hls-player';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay"
import { useIsMobile } from '@/hooks/use-mobile';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { cn } from '@/lib/utils';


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
    name: 'Plano Inicial',
    description: 'Perfeito para começar.',
    videos: 2,
    price: 197,
    pricePerVideo: 98.5,
    marketPrice: 300,
    features: [
      '2 Vídeos em Alta Qualidade',
      'Até 30 segundos cada',
      '2 Rodadas de Revisão',
      'Entrega Padrão',
    ],
    popular: false,
    purchaseLink: '#',
  },
  {
    name: 'Plano Profissional',
    description: 'Nosso plano mais popular.',
    videos: 4,
    price: 297,
    pricePerVideo: 74.25,
    marketPrice: 600,
    features: [
      '4 Vídeos em Alta Qualidade',
      'Até 60 segundos cada',
      '4 Rodadas de Revisão',
      'Entrega Expressa',
      'Arquivos Fonte Inclusos',
    ],
    popular: true,
    purchaseLink: '#',
  },
  {
    name: 'Plano Agência',
    description: 'Para grandes projetos e agências.',
    videos: 6,
    price: 397,
    pricePerVideo: 66.17,
    marketPrice: 900,
    features: [
      '6 Vídeos em Alta Qualidade',
      'Até 90 segundos cada',
      'Revisões Ilimitadas',
      'Suporte Prioritário',
      'Arquivos Fonte Inclusos',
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
  const autoplayPlugin = useRef(
    Autoplay({ delay: 1700, stopOnInteraction: true })
  );

  const packagesRef = useRef<HTMLDivElement>(null);
  const packagesEntry = useIntersectionObserver(packagesRef, { threshold: 0.1 });
  const packagesVisible = !!packagesEntry?.isIntersecting;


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
              Transforme seu marketing com vídeos de alto impacto a preços acessíveis.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild>
                <a href="#work">Conhecer nosso trabalho</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#packages">Ver Pacotes</a>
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
                <div className="flex flex-col items-center gap-4">
                   <h2 className="text-3xl font-bold font-headline mb-2 animate-pulse text-foreground">
                      Nossos Projetos
                  </h2>
                  <ArrowDown className="h-8 w-8 text-primary animate-bounce" />
                </div>
            ) : (
                <div className="flex flex-col items-center gap-4 px-4">
                    <h2 className="text-4xl font-bold font-headline mb-4">
                        Conheça Nossos Projetos
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        De startups a grandes corporações, damos vida a ideias com vídeos que
                        <br />
                        engajam e convertem. Veja como podemos impulsionar sua marca.
                    </p>
                    <ArrowDown className="h-8 w-8 text-primary animate-bounce" />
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

        <section
          id="packages"
          ref={packagesRef}
          className={cn("py-16 sm:py-24 bg-card/50 transition-opacity duration-500", isMobile && !packagesVisible && "opacity-0")}
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-4 font-headline">
              Nossos Planos
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Escolha o plano perfeito para elevar seu conteúdo. Quanto mais vídeos, maior o desconto por unidade!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
              {packages.map((pkg, i) => (
                <Card
                  key={pkg.name}
                  className={cn(`flex flex-col h-full overflow-hidden`,
                    pkg.popular ? 'border-primary ring-2 ring-primary shadow-lg shadow-primary/20' : '',
                    isMobile ? 'transition-opacity duration-700' : 'animate-in fade-in-0 slide-in-from-bottom-10 duration-1000',
                    isMobile && !packagesVisible ? 'opacity-0' : 'opacity-100',
                    `delay-${i * 200}`
                  )}
                  style={{
                    animationDelay: isMobile ? '0ms' : `${200 + i * 150}ms`
                  }}
                >
                  {pkg.popular && (
                    <div className='relative w-full flex justify-center'>
                      <Badge className="absolute top-0 -translate-y-1/2 flex items-center gap-2">
                        <Crown className="h-4 w-4 animate-pulse" />
                        Mais Popular
                      </Badge>
                    </div>
                  )}
                  <CardHeader className={cn("text-center pt-10 transition-all", isMobile && !packagesVisible && "opacity-0", isMobile && packagesVisible && "animate-in fade-in delay-300 duration-500")}>
                    <CardTitle className="text-2xl font-headline">
                      {pkg.name}
                    </CardTitle>
                    <div className={cn('flex flex-col items-center space-y-4 transition-all', isMobile && !packagesVisible && "opacity-0", isMobile && packagesVisible && "animate-in slide-in-from-bottom-5 delay-400 duration-500")}>
                        <div>
                          <span className="text-md font-medium text-muted-foreground">
                            Preço Concorrência:
                          </span>
                          <p className="text-3xl font-bold text-red-500 line-through">
                            R${pkg.marketPrice}
                          </p>
                        </div>
                        <div>
                          <span className="text-lg font-medium text-muted-foreground">
                            Nosso Preço:
                          </span>
                          <p className="text-5xl font-bold text-green-500">R${pkg.price}</p>
                          <p className="text-sm text-muted-foreground mt-1">ou em até 12x no cartão</p>
                        </div>
                    </div>
                    <CardDescription>
                      {pkg.videos} vídeos por R${pkg.pricePerVideo.toFixed(2).replace('.',',')}{' '}
                      cada
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <ul className="space-y-3 text-sm">
                      {pkg.features.map((feature, featureIndex) => (
                        <li key={feature} className={cn("flex items-center transition-all", isMobile && !packagesVisible && "opacity-0", isMobile && packagesVisible && "animate-in slide-in-from-bottom-5 duration-500")}
                        style={{
                          animationDelay: `${600 + featureIndex * 100}ms`
                        }}
                        >
                          <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                          <span className="text-muted-foreground">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className={cn("transition-all", isMobile && !packagesVisible && "opacity-0", isMobile && packagesVisible && "animate-in slide-in-from-bottom-5 delay-1000 duration-500")}>
                    <Button
                      asChild
                      className="w-full"
                      variant={pkg.popular ? 'default' : 'outline'}
                    >
                      <a href={pkg.purchaseLink}>Contratar Agora</a>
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
