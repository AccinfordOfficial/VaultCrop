
import { useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Join a Chit Group",
    description: "Register with ValutCrop and select a chit scheme that suits your financial capacity and goals.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Make Regular Contributions",
    description: "Pay a fixed monthly installment to the chit fund as agreed upon when joining the scheme.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Participate in Auctions",
    description: "Each month, members bid to win the pot. The lowest bidder wins and receives the pot minus their bid.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
  },
  {
    id: 4,
    title: "Receive Your Fund",
    description: "Each member gets a chance to receive the fund, either by winning the auction or automatically in the final month.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    id: 5,
    title: "Complete the Cycle",
    description: "Continue paying monthly installments until the chit cycle is complete, even after receiving your fund.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
];

const HowChitsWork = () => {
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
          }
        });
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.1,
      }
    );

    const stepElements = stepsRef.current?.querySelectorAll(".step-item");
    stepElements?.forEach((el) => observer.observe(el));

    return () => {
      stepElements?.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <section id="how-chits-work" className="py-20 bg-gradient-to-b from-white bg-white01">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-lightBlue  text-sm font-medium mb-4 animate-fade-in">
            Step-by-Step Process
          </div>
          <h2 className="heading-lg text-gray-900 mb-6 animate-fade-in animate-delay-100">
            How Chit Funds Work
          </h2>
          <p className="text-lg text-gray-600 animate-fade-in animate-delay-200">
            Chit funds are a unique blend of savings and credit, offering a
            disciplined way to save while providing access to funds when needed.
            Here's how they work:
          </p>
        </div>

        <div 
          ref={stepsRef}
          className="max-w-5xl mx-auto relative"
        >
          {/* Vertical line connector */}
          <div className="absolute left-[2.25rem] top-10 bottom-10 w-0.5 bg-gradient-to-b bg-blue01 to-brand-navy/20 hidden md:block"></div>
          
          {steps.map((step, index) => (
            <div 
              key={step.id} 
              className={cn(
                "step-item flex mb-16 opacity-0 relative group",
                index % 2 === 0 ? "md:flex-row" : "md:flex-row items-start"
              )}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Step Number Circle with Icon */}
              <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-full bg-blue01 bg-blue01 flex items-center justify-center 
                z-10 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-brand-navy/20">
                {step.icon}
              </div>
              
              {/* Content */}
              <div className="flex-grow pt-2 md:pt-4 px-6 md:px-10">
                <div className="bg-blue01 rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-300
                  border border-gray-100 group-hover:border-brand-navy/10">
                  <div className="flex items-center mb-2">
                    <span className="text-brand-gold font-bold mr-2">Step {step.id}</span>
                    <h3 className="heading-sm text-white">{step.title}</h3>
                  </div>
                  <p className="text-gray-600 text-white">{step.description}</p>
                  
                  {/* Links or additional info could go here */}
                  <div className="mt-4 text-brand-navy text-sm font-medium flex items-center 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>Learn more</span>
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 animate-fade-in bg-calci">
          <div className="max-w-2xl mx-auto text-white rounded-lg p-8 shadow-xl">
            <h3 className="heading-md mb-4">Ready to Start Your Chit Fund Journey?</h3>
            <p className="text-white/80 mb-8">
              Join ValutCrop Chits today and experience the benefits of a disciplined savings plan 
              with access to funds when you need them.
            </p>
            <Button
              size="lg"
              className="font-semibold button-animation"
              onClick={() => {
                const element = document.getElementById('enquiry-modal');
                if (element) {
                  element.click();
                }
              }}
            >
              Get Started Today
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowChitsWork;
