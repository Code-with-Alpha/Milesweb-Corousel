const Header = () => {
  return (
    <header className="frame fixed top-0 left-0 right-0 z-50 p-4 md:p-6 lg:p-8 grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
      <h1 className="frame__title text-foreground text-xs md:text-sm font-light tracking-wide">
        On-Scroll 3D Carousel
      </h1>
      <nav className="frame__links hidden md:flex gap-4 lg:gap-6 text-xs md:text-sm justify-center">
        <a 
          href="https://tympanus.net/codrops/?p=93330" 
          className="line text-muted-foreground hover:text-foreground transition-colors relative after:content-[''] after:absolute after:w-full after:h-px after:bottom-0 after:left-0 after:bg-foreground after:scale-x-0 after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
        >
          Article
        </a>
        <a 
          href="https://github.com/codrops/3DCarousel/" 
          className="line text-muted-foreground hover:text-foreground transition-colors relative after:content-[''] after:absolute after:w-full after:h-px after:bottom-0 after:left-0 after:bg-foreground after:scale-x-0 after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
        >
          Code
        </a>
        <a 
          href="https://tympanus.net/codrops/demos/" 
          className="line text-muted-foreground hover:text-foreground transition-colors relative after:content-[''] after:absolute after:w-full after:h-px after:bottom-0 after:left-0 after:bg-foreground after:scale-x-0 after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
        >
          All demos
        </a>
      </nav>
      <nav className="frame__tags flex gap-3 md:gap-4 text-xs md:text-sm md:justify-end flex-wrap">
        <a 
          href="https://tympanus.net/codrops/demos/?tag=3d" 
          className="line text-muted-foreground hover:text-foreground transition-colors relative after:content-[''] after:absolute after:w-full after:h-px after:bottom-0 after:left-0 after:bg-foreground after:scale-x-0 after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
        >
          #3d
        </a>
        <a 
          href="https://tympanus.net/codrops/demos/?tag=carousel" 
          className="line text-muted-foreground hover:text-foreground transition-colors relative after:content-[''] after:absolute after:w-full after:h-px after:bottom-0 after:left-0 after:bg-foreground after:scale-x-0 after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
        >
          #carousel
        </a>
        <a 
          href="https://tympanus.net/codrops/demos/?tag=page-transition" 
          className="line text-muted-foreground hover:text-foreground transition-colors relative after:content-[''] after:absolute after:w-full after:h-px after:bottom-0 after:left-0 after:bg-foreground after:scale-x-0 after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left whitespace-nowrap"
        >
          #page-transition
        </a>
      </nav>
    </header>
  );
};

export default Header;
