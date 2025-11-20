export const getCarouselCellTransforms = (count: number, radius: number): string[] => {
  const angleStep = 360 / count;
  return Array.from({ length: count }, (_, i) => {
    const angle = i * angleStep;
    return `rotateY(${angle}deg) translateZ(${radius}px)`;
  });
};

export const preloadImages = (selector = 'img'): Promise<void> => {
  return new Promise((resolve) => {
    const images = Array.from(document.querySelectorAll<HTMLImageElement>(selector));
    const promises = images.map((img) => {
      return new Promise<void>((res) => {
        if (img.complete) {
          res();
        } else {
          img.onload = () => res();
          img.onerror = () => res();
        }
      });
    });
    Promise.all(promises).then(() => resolve());
  });
};
