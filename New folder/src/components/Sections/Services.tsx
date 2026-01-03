
import { 
  CircleDollarSign, 
  Landmark, 
  LineChart, 
  TrendingUp, 
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

const services = [
  {
    id: "chit-funds",
    title: "Chit Funds",
    description: "Our secure and transparent chit fund schemes help you save and earn through a community-based approach.",
    icon: CircleDollarSign,
    color: "bg-blue-50",
    iconColor: "text-blue-600",
    delay: "0",
    img1: '../../../public/images/chitfunds.jpg',
    features: [
      "Multiple chit fund schemes to choose from",
      "Transparent auction process",
      "Secure and regulated operation",
      "Flexible payment options",
      "Digital access to your chit funds"
    ]
  },
  {
    id: "loans",
    title: "Loans",
    description: "Get quick access to funds with our flexible loan options tailored to meet your personal and business needs.",
    icon: Landmark,
    color: "bg-emerald-50",
    iconColor: "text-emerald-600",
    delay: "100",
    img1: '../../../public/images/Loans.jpg',
    features: [
      "Personal loans with competitive interest rates",
      "Business loans for expansion and operations",
      "Quick approval process",
      "Minimal documentation required",
      "Flexible repayment options"
    ]
  },
  {
    id: "financial-planning",
    title: "Financial Planning",
    description: "Our expert advisors help create comprehensive financial plans to achieve your short and long-term goals.",
    icon: LineChart,
    color: "bg-purple-50",
    iconColor: "text-purple-600",
    delay: "200",
    img1: '../../../public/images/planning.jpg',
    features: [
      "Personalized financial roadmap",
      "Retirement planning",
      "Tax efficiency strategies",
      "Investment portfolio analysis",
      "Regular financial check-ups"
    ]
  },
  {
    id: "investment-plans",
    title: "Investment Plans",
    description: "Explore our diverse investment options designed to maximize returns while managing risk effectively.",
    icon: TrendingUp,
    color: "bg-amber-50",
    iconColor: "text-amber-600",
    delay: "300",
    img1: '../../../public/images/Loans.jpg',
    features: [
      "Mutual fund investments",
      "Fixed deposits with attractive returns",
      "Stock market advisory",
      "Real estate investment opportunities",
      "Gold and commodity investments"
    ]
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-lightBlue text-brand-navy text-sm font-medium mb-4 animate-fade-in">Our Services</div>
          <h2 className="heading-lg text-gray-900 mb-6 animate-fade-in animate-delay-100">Comprehensive Financial Solutions</h2>
          <p className="text-lg text-gray-600 animate-fade-in animate-delay-200">
            At ValutCrop, we offer a wide range of financial services tailored to meet your unique needs and help you achieve your financial goals.
          </p>
        </div>
        
        {services.map((service) => (
          <div 
            key={service.id}
            id={service.id}
            className="mb-16 last:mb-0 animate-fade-in"
            style={{ animationDelay: `${parseInt(service.delay)}ms` }}
          >
            <div className="bg-white rounded-xl overflow-hidden shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Service Info Section */}
                <div className="p-8 md:p-10">
                  <div className={cn("p-3 rounded-full w-14 h-14 flex items-center justify-center mb-6", service.color)}>
                    <service.icon className={cn("h-7 w-7", service.iconColor)} />
                  </div>
                  <h3 className="heading-md text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  
                  <div className="mb-8">
                    <h4 className="font-medium text-gray-900 mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <span className={cn("mr-2 mt-1 rounded-full p-0.5", service.iconColor)}>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    className="mt-auto bg-brand-darkBlue border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white transition-colors flex items-center"
                  >
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
                
                {/* Service Image Section */}
                <div className="bg-gray-100 hidden md:block">
                  
                  <img 
                    src={service.img1} 
                    alt={service.title} 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Feature Banner */}
        <div className="mt-16 relative rounded-2xl overflow-hidden bg-brand-navy">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-navy to-brand-navy/60 mix-blend-multiply"></div>
            <img 
              src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=3270&auto=format&fit=crop" 
              alt="Service Banner" 
              className="w-full h-full object-cover object-center"
            />
          </div>
          
          <div className="relative py-12 px-6 md:py-16 md:px-12 lg:px-16">
            <div className="max-w-2xl">
              <div className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium mb-4">Premium Service</div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">Personalized Financial Consultation</h2>
              <p className="text-white/80 text-lg mb-8">
                Schedule a one-on-one consultation with our financial experts to create a customized plan tailored to your unique financial situation and goals.
              </p>
              <Button 
                className="bg-white bg-orange-400 hover:bg-opacity-90 button-animation"
              >
                Book a Consultation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
