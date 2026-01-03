
import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=3387&auto=format&fit=crop",
    rating: 5,
    text: "ValutCrop has transformed my financial planning. Their chit fund scheme helped me save for my son's education in a disciplined manner. The staff is extremely helpful and transparent about all processes."
  },
  {
    id: 2,
    name: "Ramesh Patel",
    location: "Bangalore",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=3387&auto=format&fit=crop",
    rating: 5,
    text: "I've been a customer of ValutCrop for over 3 years. Their investment plans offered better returns than traditional options, and their team guided me through every step of the process."
  },
  {
    id: 3,
    name: "Anjali Gupta",
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=3361&auto=format&fit=crop",
    rating: 4,
    text: "The loan processing at ValutCrop was quick and hassle-free. Their competitive interest rates and flexible repayment options made it easy for me to manage my small business expenses."
  },
  {
    id: 4,
    name: "Vikram Singh",
    location: "Chennai",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=3270&auto=format&fit=crop",
    rating: 5,
    text: "ValutCrop's financial planning service helped me organize my finances and plan for retirement. Their expert advisors provided personalized solutions that aligned perfectly with my goals."
  },
  {
    id: 5,
    name: "Sunita Reddy",
    location: "Hyderabad",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=3387&auto=format&fit=crop",
    rating: 5,
    text: "I was hesitant about chit funds initially, but ValutCrop's transparent approach and professional management changed my perception. Now I'm enrolled in my second chit scheme with them."
  },
  {
    id: 6,
    name: "Akash Joshi",
    location: "Pune",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=3387&auto=format&fit=crop",
    rating: 4,
    text: "The customer service at ValutCrop is exceptional. They promptly address all queries and provide regular updates on my investments. Truly a customer-focused financial institution."
  }
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const totalTestimonials = testimonials.length;
  const visibleItems = 3;

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prevIndex) => (prevIndex + 1) % totalTestimonials);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prevIndex) => (prevIndex === 0 ? totalTestimonials - 1 : prevIndex - 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  // Auto-slide every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 6000);
    
    return () => clearInterval(interval);
  }, [activeIndex, isAnimating]);

  return (
    <section id="testimonies" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-lightBlue text-brand-navy text-sm font-medium mb-4 animate-fade-in">
            Testimonials
          </div>
          <h2 className="heading-lg text-gray-900 mb-6 animate-fade-in animate-delay-100">
            What Our Customers Say
          </h2>
          <p className="text-lg text-gray-600 animate-fade-in animate-delay-200">
            Thousands of customers trust ValutCrop for their financial needs. Here's what some of them have to say about their experience with us.
          </p>
        </div>
        
        <div className="relative">
          {/* Navigation Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none z-10">
            <button
              onClick={prevSlide}
              className="p-2 rounded-full bg-white shadow-md text-brand-navy hover:bg-gray-50 transition-colors pointer-events-auto"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={nextSlide}
              className="p-2 rounded-full bg-white shadow-md text-brand-navy hover:bg-gray-50 transition-colors pointer-events-auto"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
          
          {/* Testimonials Carousel */}
          <div 
            ref={containerRef}
            className="flex transition-transform duration-500 ease-out-expo"
            style={{
              transform: `translateX(-${(activeIndex * 100) / visibleItems}%)`,
            }}
          >
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id}
                className={cn(
                  "px-4 min-w-full md:min-w-[50%] lg:min-w-[33.333%] transition-opacity duration-500",
                  Math.abs(activeIndex - index) >= visibleItems && "opacity-0"
                )}
              >
                <div className="h-full bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-100 p-6 flex flex-col">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden mr-4 border border-gray-200">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-display font-medium text-gray-900">{testimonial.name}</h3>
                      <p className="text-sm text-gray-500">{testimonial.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "h-4 w-4",
                          i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                        )}
                      />
                    ))}
                  </div>
                  
                  <p className="text-gray-600 italic flex-grow">{testimonial.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: totalTestimonials }).map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-300",
                index === activeIndex 
                  ? "bg-brand-navy w-4" 
                  : "bg-gray-300 hover:bg-gray-400"
              )}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
