
import { ArrowRight, Award, BarChart3, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import About from './Sections/About';
import Products from './Sections/Product';
import Testimonials from "./Sections/Testimonials";

const QuickOverview = () => {
  const features = [
    {
      icon: <Shield className="h-10 w-10 text-brand-navy" />,
      title: "Secure & Regulated",
      description: "All our chit funds are registered and regulated under the Chit Funds Act, ensuring complete legal compliance and security for your investments."
    },
    {
      icon: <BarChart3 className="h-10 w-10 text-brand-navy" />,
      title: "Flexible Investment Options",
      description: "Choose from a wide range of chit schemes with varying durations and contribution amounts tailored to meet your financial goals."
    },
    {
      icon: <Users className="h-10 w-10 text-brand-navy" />,
      title: "10,000+ Happy Customers",
      description: "Join our growing community of satisfied customers who have achieved their financial goals through our transparent and reliable services."
    },
    {
      icon: <Award className="h-10 w-10 text-brand-navy" />,
      title: "Award-Winning Service",
      description: "Recognized for excellence in customer service and innovative financial solutions in the chit fund industry."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b bg-white  to-brand-lightBlue/20">

      <About></About>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-lightBlue text-brand-navy text-sm font-medium mb-4 animate-fade-in">
            ValutCrop Advantage
          </div>
          <h2 className="heading-lg text-gray-900 mb-6 animate-fade-in animate-delay-100">
            Why Choose ValutCrop Chits?
          </h2>
          <p className="text-lg text-gray-600 animate-fade-in animate-delay-200">
            For over a decade, ValutCrop has been helping individuals achieve their financial goals through transparent, reliable, and customer-focused chit fund services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 p-3 bg-brand-lightBlue/50 rounded-full">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-display font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-8 animate-fade-in animate-delay-400">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="heading-md text-gray-900 mb-4">Get Started with ValutCrop Today</h3>
              <p className="text-lg text-gray-600 mb-6">
                Ready to take the first step towards a secure financial future? Explore our services or get in touch with our expert advisors to learn how ValutCrop can help you achieve your financial goals.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild className="bg-brand-navy hover:bg-brand-darkBlue text-white button-animation">
                  <Link to="/services">Explore Our Services</Link>
                </Button>
                <Button asChild variant="outline" className="border-brand-navy text-brand-navy hover:bg-brand-lightBlue/20 bg-brand-darkBlue">
                  <Link to="/contact" className="flex items-center">
                    Contact Us <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="order-first lg:order-last">
              <div className="relative">
                <div className="absolute -top-3 -right-3 w-full h-full border-2 border-brand-gold rounded-xl"></div>
                <img 
                  src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=2370&auto=format&fit=crop" 
                  alt="Financial Planning" 
                  className="rounded-xl w-full h-auto shadow-lg relative z-10"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mb-4">

      <Products></Products>

      <Testimonials></Testimonials>

      </div>
    </section>
  );
};

export default QuickOverview;
