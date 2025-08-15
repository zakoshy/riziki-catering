import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const menuItems = [
  {
    name: 'Pilau ya Kuku',
    description: 'Aromatic spiced rice cooked with tender chicken, a true coastal classic.',
    image: { src: 'https://placehold.co/600x400.png', hint: 'kenyan food' },
  },
  {
    name: 'Nyama Choma Platter',
    description: 'Succulent grilled goat meat, served with kachumbari salad and ugali.',
    image: { src: 'https://placehold.co/600x400.png', hint: 'african cuisine' },
  },
  {
    name: 'Chapati & Beef Stew',
    description: 'Soft, flaky flatbread paired with a rich and hearty slow-cooked beef stew.',
    image: { src: 'https://placehold.co/600x400.png', hint: 'catering dish' },
  },
  {
    name: 'Samaki wa Kupaka',
    description: 'Grilled fish smothered in a creamy, tangy coconut and tamarind sauce.',
    image: { src: 'https://placehold.co/600x400.png', hint: 'grilled fish' },
  },
];

const Menu = () => {
  return (
    <section id="menu" className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Menu Highlights</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            A taste of our most beloved dishes, crafted with fresh, local ingredients and a passion for flavor.
          </p>
        </div>
        <div className="mx-auto mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {menuItems.map((item) => (
            <Card key={item.name} className="overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="relative h-64 w-full md:h-auto">
                  <Image
                    src={item.image.src}
                    alt={item.name}
                    layout="fill"
                    objectFit="cover"
                    data-ai-hint={item.image.hint}
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <CardHeader>
                    <CardTitle className="font-headline text-2xl">{item.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{item.description}</CardDescription>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
