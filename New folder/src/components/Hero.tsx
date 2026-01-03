
import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Hero1 from '../../public/images/hero1.jpeg';

const slides = [
  {
    id: 1,
    image: "../../public/images/hero1.jpeg",
    heading: "Secure Your Future with ValutCrop Chits",
    subheading: "Trusted Chit Fund Services for Over a Decade",
    ctaLink: "#services",
    ctaText: "Discover More",
    alignText: "left"
  },
  {
    id: 2,
    image: "../../public/images/hero3.png",
    heading: "Smart Investment Solutions",
    subheading: "Customized plans to help achieve your financial goals",
    ctaLink: "#investment-plans",
    ctaText: "Explore Plans",
    alignText: "center"
  },
  {
    id: 3,
    image: "../../public/images/hero7.jpeg",
    heading: "Expert Financial Planning",
    subheading: "Professional advice to navigate your financial journey",
    ctaLink: "#financial-planning",
    ctaText: "Learn More",
    alignText: "right"
  },
  {
    id: 4,
    image: "../../public/images/hero10.png",
    heading: "Flexible Loan Options",
    subheading: "Quick approvals with competitive interest rates",
    ctaLink: "#loans",
    ctaText: "Get Started",
    alignText: "center"
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);
  const totalSlides = slides.length;

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
    setTimeout(() => setIsAnimating(false), 1000);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
    setTimeout(() => setIsAnimating(false), 1000);
  };

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentSlide) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 1000);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    
    // If the touch movement is significant enough
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  useEffect(() => {
    // Auto-advancing slides
    autoPlayRef.current = setTimeout(nextSlide, 6000);
    
    return () => {
      if (autoPlayRef.current) {
        clearTimeout(autoPlayRef.current);
      }
    };
  }, [currentSlide]);

  return (
    <section 
      id="home" 
      className="relative w-full h-screen overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={cn(
            "carousel-slide absolute inset-0 w-full h-full",
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          )}
        >
          {/* Image with gradient overlay */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30 z-10" />
            <img
              src={slide.image}
              alt={slide.heading}
              className="w-full h-full object-cover object-center"
            />
          </div>
          
          {/* Text content */}
          <div className="relative z-20 h-full flex items-center">
            <div 
              className={cn(
                "container mx-auto px-6 md:px-12",
                slide.alignText === "center" && "text-center",
                slide.alignText === "right" && "text-right"
              )}
            >
              <div 
                className={cn(
                  "max-w-2xl",
                  slide.alignText === "center" && "mx-auto",
                  slide.alignText === "right" && "ml-auto"
                )}
              >
                <h1 
                  className="heading-xl text-white mb-4 leading-tight"
                  style={{
                    opacity: index === currentSlide ? 1 : 0,
                    transform: index === currentSlide ? 'translateY(0)' : 'translateY(20px)',
                    transition: 'opacity 0.8s ease, transform 1s ease',
                    transitionDelay: '0.3s'
                  }}
                >
                  {slide.heading}
                </h1>
                <p 
                  className="text-white/90 text-lg md:text-xl mb-8"
                  style={{
                    opacity: index === currentSlide ? 1 : 0,
                    transform: index === currentSlide ? 'translateY(0)' : 'translateY(20px)',
                    transition: 'opacity 0.8s ease, transform 1s ease',
                    transitionDelay: '0.5s'
                  }}
                >
                  {slide.subheading}
                </p>
                <div
                  style={{
                    opacity: index === currentSlide ? 1 : 0,
                    transform: index === currentSlide ? 'translateY(0)' : 'translateY(20px)',
                    transition: 'opacity 0.8s ease, transform 1s ease',
                    transitionDelay: '0.7s'
                  }}
                >
                  <Button 
                    asChild
                    size="lg" 
                    className="bg-brand-navy hover:bg-brand-darkBlue button-animation"
                  >
                    <a href={slide.ctaLink}>{slide.ctaText}</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
      
      {/* Navigation Arrows */}
      <div className="absolute z-30 left-0 right-0 top-1/2 -translate-y-1/2 container mx-auto px-4 flex justify-between pointer-events-none">
        <button
          onClick={prevSlide}
          className="p-2 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors pointer-events-auto"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={nextSlide}
          className="p-2 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors pointer-events-auto"
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
      
      {/* Indicators */}
      <div className="absolute z-30 bottom-8 left-0 right-0 flex justify-center space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={cn(
              "w-3 h-3 rounded-full transition-all duration-300",
              index === currentSlide 
                ? "bg-white scale-100" 
                : "bg-white/40 scale-90 hover:bg-white/60"
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
