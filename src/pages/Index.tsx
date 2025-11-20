import { useEffect, useState } from 'react';
import gsap from 'gsap';
import Header from '@/components/Header';
import Carousel from '@/components/Carousel';
import Preview from '@/components/Preview';
import { useCarouselAnimation } from '@/hooks/useCarouselAnimation';
import img1 from '@/assets/img1.webp';
import img2 from '@/assets/img2.webp';
import img3 from '@/assets/img3.webp';
import img4 from '@/assets/img4.webp';
import img13 from '@/assets/img13.webp';
import img14 from '@/assets/img14.webp';
import img25 from '@/assets/img25.webp';
import img61 from '@/assets/img61.webp';

// Access GSAP plugins from global scope (loaded via script tags)
declare global {
  interface Window {
    ScrollTrigger: any;
    ScrollSmoother: any;
    ScrollToPlugin: any;
    SplitText: any;
  }
}

const carouselsData = [
  {
    id: 'preview-1',
    title: 'Haute Couture Nights — Paris',
    images: [img1, img2, img3, img4],
    previewItems: [
      { image: img1, caption: 'Kai Vega' },
      { image: img2, caption: 'Riven Juno' },
      { image: img3, caption: 'Lex Orion' },
      { image: img4, caption: 'Ash Kairos' },
      { image: img1, caption: 'Juno Sol' },
      { image: img2, caption: 'Soren Nyx' },
      { image: img3, caption: 'Zara Onyx' },
      { image: img4, caption: 'Nova Jet' },
    ],
  },
  {
    id: 'preview-2',
    title: 'Vogue Evolution — New York City',
    images: [img13, img14, img13, img14],
    previewItems: [
      { image: img13, caption: 'Quinn Ash' },
      { image: img14, caption: 'Reeve Storm' },
      { image: img13, caption: 'Skylar Frost' },
      { image: img14, caption: 'Jett Blaze' },
      { image: img13, caption: 'Phoenix Vale' },
      { image: img14, caption: 'Winter Sky' },
      { image: img13, caption: 'Axel Nova' },
      { image: img14, caption: 'Ember Ray' },
    ],
  },
  {
    id: 'preview-3',
    title: 'Glamour in the Desert — Dubai',
    images: [img25, img25, img25, img25],
    previewItems: [
      { image: img25, caption: 'Luca Raine' },
      { image: img25, caption: 'Rory Vale' },
      { image: img25, caption: 'Sable Zev' },
      { image: img25, caption: 'Ellis Nova' },
      { image: img25, caption: 'Wren Asher' },
      { image: img25, caption: 'Zane Sky' },
      { image: img25, caption: 'Rowan Juno' },
      { image: img25, caption: 'Fenix Blade' },
    ],
  },
  {
    id: 'preview-4',
    title: 'Street Style Chronicles — London',
    images: [img14, img13, img14, img13],
    previewItems: [
      { image: img14, caption: 'River Moss' },
      { image: img13, caption: 'Sage Quinn' },
      { image: img14, caption: 'Dakota Storm' },
      { image: img13, caption: 'Harper Wilde' },
      { image: img14, caption: 'Cameron Grey' },
      { image: img13, caption: 'Avery Knight' },
      { image: img14, caption: 'Taylor Moon' },
      { image: img13, caption: 'Jordan Blaze' },
    ],
  },
  {
    id: 'preview-5',
    title: 'Avant-Garde Vision — Milan',
    images: [img3, img4, img1, img2],
    previewItems: [
      { image: img3, caption: 'Milan Cruz' },
      { image: img4, caption: 'Dante Noir' },
      { image: img1, caption: 'Aria Luna' },
      { image: img2, caption: 'Lux Sterling' },
      { image: img3, caption: 'Vero Haze' },
      { image: img4, caption: 'Nico Frost' },
      { image: img1, caption: 'Bella Storm' },
      { image: img2, caption: 'Marco Ash' },
    ],
  },
  {
    id: 'preview-6',
    title: 'Future Fashion Forward — Tokyo',
    images: [img61, img61, img61, img61],
    previewItems: [
      { image: img61, caption: 'Yuki Starlight' },
      { image: img61, caption: 'Hiro Neon' },
      { image: img61, caption: 'Suki Cyber' },
      { image: img61, caption: 'Kai Digital' },
      { image: img61, caption: 'Mika Future' },
      { image: img61, caption: 'Ryu Electric' },
      { image: img61, caption: 'Aiko Nova' },
      { image: img61, caption: 'Kenji Pulse' },
    ],
  },
];

const Index = () => {
  const [activePreview, setActivePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useCarouselAnimation();

  useEffect(() => {
    document.body.classList.add('loading');

    // Wait for GSAP plugins to load
    const initScrollSmoother = () => {
      if (typeof window.ScrollTrigger !== 'undefined' && typeof window.ScrollSmoother !== 'undefined') {
        gsap.registerPlugin(window.ScrollTrigger, window.ScrollSmoother, window.ScrollToPlugin);
        
        // Initialize ScrollSmoother
        const smoother = window.ScrollSmoother.create({
          smooth: 1,
          effects: true,
          normalizeScroll: true,
        });

        // Simulate loading
        setTimeout(() => {
          setIsLoading(false);
          document.body.classList.remove('loading');
        }, 1000);

        return () => {
          smoother?.kill();
        };
      } else {
        // Retry if plugins not loaded yet
        setTimeout(initScrollSmoother, 100);
      }
    };

    initScrollSmoother();
  }, []);

  const handlePreviewOpen = (previewId: string) => {
    setActivePreview(previewId);
    document.body.style.overflow = 'hidden';
  };

  const handlePreviewClose = () => {
    setActivePreview(null);
    document.body.style.overflow = '';
  };

  return (
    <>
      <Header />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="pt-32 pb-20">
            <div className="scene-wrapper space-y-[100vh]">
              {carouselsData.map((carousel) => (
                <Carousel
                  key={carousel.id}
                  title={carousel.title}
                  images={carousel.images}
                  previewId={carousel.id}
                  onTitleClick={handlePreviewOpen}
                />
              ))}
            </div>
          </main>
        </div>
      </div>

      <div className="preview-wrapper">
        {carouselsData.map((carousel) => (
          <Preview
            key={carousel.id}
            id={carousel.id}
            title={carousel.title}
            items={carousel.previewItems}
            isActive={activePreview === carousel.id}
            onClose={handlePreviewClose}
          />
        ))}
      </div>
    </>
  );
};

export default Index;
