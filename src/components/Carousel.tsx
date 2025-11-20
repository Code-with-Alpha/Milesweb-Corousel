import { useEffect, useRef } from 'react';
import Card from './Card';

interface CarouselProps {
  images: string[];
  title: string;
  previewId: string;
  radius?: number;
  onTitleClick?: (previewId: string) => void;
}

const Carousel = ({ images, title, previewId, radius = 500, onTitleClick }: CarouselProps) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!carouselRef.current) return;

    const cells = carouselRef.current.querySelectorAll('.carousel__cell');
    const angleStep = 360 / cells.length;

    cells.forEach((cell, i) => {
      const angle = i * angleStep;
      (cell as HTMLElement).style.transform = `rotateY(${angle}deg) translateZ(${radius}px)`;
    });
  }, [radius]);

  const handleTitleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onTitleClick) {
      onTitleClick(previewId);
    }
  };

  return (
    <div className="scene" ref={sceneRef} data-radius={radius}>
      <h2 className="scene__title" data-speed="0.7">
        <a href={`#${previewId}`} onClick={handleTitleClick}>
          <span>{title}</span>
        </a>
      </h2>
      <div className="carousel" ref={carouselRef}>
        {images.map((img, index) => (
          <div key={index} className="carousel__cell">
            <Card imageUrl={img} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
