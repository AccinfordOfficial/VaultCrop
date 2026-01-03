
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import AboutusImg from '../../../public/images/aboutus.jpeg';

const About = () => {
  return (
    
    <section id="about" className="bg-white overflow-hidden">

<div className="container mx-auto px-4 sm:px-6 lg:px-8">
  
      </div>
      

        <div className="lg:flex lg:items-center lg:space-x-12">
          {/* Image Section */}
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-full h-full border-2 border-brand-navy rounded-xl"></div>
              <div className="relative z-10 rounded-xl overflow-hidden shadow-xl transform transition-transform duration-500 hover:scale-[1.02]">
                <img 
                  src={AboutusImg} 
                  alt="ValutCrop Team" 
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 to-transparent"></div>
              </div>
             
            </div>
          </div>
          
          {/* Content Section */}
          <div className="lg:w-1/2">
            <div className="space-y-6">
              <div className="inline-block px-3 py-1 rounded-full bg-brand-lightBlue text-brand-navy text-sm font-medium animate-fade-in">About Us</div>
              <h2 className="heading-lg text-gray-900 animate-fade-in animate-delay-100"><span className="">ValutCrop</span> – Your Reliable Partner in Financial Growth</h2>
              <p className="text-lg text-gray-600 leading-relaxed animate-fade-in animate-delay-200">
                ValutCrop Chits and Finance Pvt Ltd has been a leading provider of chit fund and financial services for over a decade. We've helped thousands of customers achieve their financial goals through our transparent, reliable, and customer-focused approach.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 animate-fade-in animate-delay-300">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-lightBlue flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">Our Mission</h3>
                    <p className="text-gray-600 mt-1">To empower individuals with accessible and transparent financial solutions.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-lightBlue flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">Our Vision</h3>
                    <p className="text-gray-600 mt-1">To become the most trusted financial services provider in the region.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-lightBlue flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">Experienced Team</h3>
                    <p className="text-gray-600 mt-1">Our experts bring decades of combined experience in financial services.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-lightBlue flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">Trust & Security</h3>
                    <p className="text-gray-600 mt-1">We prioritize the security and confidentiality of your investments.</p>
                  </div>
                </div>
              </div>
              
              <div className="pt-6 animate-fade-in animate-delay-400">
                <Button 
                  asChild
                  className="bg-brand-navy hover:bg-brand-darkBlue text-white button-animation"
                >
                  <a href="#services">Learn More</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      
    </section>
  );
};

export default About;
