interface PreviewItem {
  image: string;
  caption: string;
}

interface PreviewProps {
  id: string;
  title: string;
  items: PreviewItem[];
  isActive: boolean;
  onClose: () => void;
}

const Preview = ({ id, title, items, isActive, onClose }: PreviewProps) => {
  return (
    <div 
      className={`preview fixed inset-0 z-[100] bg-background overflow-y-auto transition-opacity duration-500 ${
        isActive ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      id={id}
    >
      <header className="preview__header sticky top-0 z-10 bg-background/95 backdrop-blur-sm p-6 md:p-8 flex items-center justify-between border-b border-border">
        <h2 className="preview__title text-2xl md:text-4xl font-serif">
          <span>{title}</span>
        </h2>
        <button 
          className="preview__close text-xl md:text-2xl font-light hover:opacity-70 transition-opacity"
          onClick={onClose}
        >
          Close ×
        </button>
      </header>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-6 md:p-8">
        {items.map((item, index) => (
          <figure 
            key={index}
            className="grid__item group cursor-pointer"
            role="img"
            aria-labelledby={`caption-${id}-${index}`}
          >
            <div 
              className="grid__item-image aspect-[3/4] bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{ backgroundImage: `url(${item.image})` }}
            />
            <figcaption 
              className="grid__item-caption mt-2 text-sm text-muted-foreground"
              id={`caption-${id}-${index}`}
            >
              <h3>{item.caption}</h3>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
};

export default Preview;
