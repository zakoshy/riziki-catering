import Image from 'next/image';

const galleryImages = [
  { src: 'https://placehold.co/600x400.png', alt: 'Wedding reception catering', hint: 'wedding food' },
  { src: 'https://placehold.co/600x400.png', alt: 'Corporate event buffet', hint: 'corporate event' },
  { src: 'https://placehold.co/600x400.png', alt: 'Birthday party food spread', hint: 'party food' },
  { src: 'https://placehold.co/600x400.png', alt: 'Beautifully plated dish', hint: 'event catering' },
  { src: 'https://placehold.co/600x400.png', alt: 'Guests enjoying food', hint: 'happy guests' },
  { src: 'https://placehold.co/600x400.png', alt: 'Outdoor event setup', hint: 'outdoor catering' },
];

const Gallery = () => {
  return (
    <section id="gallery">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Our Gallery</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            A glimpse into the delicious moments and unforgettable events we've had the pleasure of catering.
          </p>
        </div>
        <div className="mx-auto mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {galleryImages.map((image, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg">
              <Image
                src={image.src}
                alt={image.alt}
                width={600}
                height={400}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={image.hint}
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
