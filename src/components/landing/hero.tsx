import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const Hero = () => {
  return (
    <section id="home" className="relative h-[80vh] min-h-[600px] w-full py-0">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://placehold.co/1920x1080.png"
          alt="Beautifully presented catering dishes"
          layout="fill"
          objectFit="cover"
          className="brightness-50"
          data-ai-hint="catering event"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
      </div>
      <div className="container relative z-10 mx-auto flex h-full flex-col items-center justify-center text-center text-primary-foreground">
        <h1 className="font-headline text-4xl font-bold sm:text-5xl md:text-6xl lg:text-7xl">
          Delicious Moments, Unforgettable Events
        </h1>
        <p className="mt-4 max-w-2xl font-body text-lg md:text-xl">
          Experience the taste of excellence with Riziki Catering. We bring passion, flavor, and professional service to every event in Kisii County and beyond.
        </p>
        <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
          <Link href="#contact">Book Us Now</Link>
        </Button>
      </div>
    </section>
  );
};

export default Hero;
