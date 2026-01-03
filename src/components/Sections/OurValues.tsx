
import { Lightbulb, UserCheck, TrendingUp, Heart, ShieldCheck } from "lucide-react";

const OurValues = () => {
  const values = [
    {
      icon: <TrendingUp className="h-5 w-5" />,
      title: "Excellence",
      description: "We strive for excellence in all our services, consistently exceeding customer expectations."
    },
    {
      icon: <UserCheck className="h-5 w-5" />,
      title: "Integrity",
      description: "We uphold the highest ethical standards in all our dealings, ensuring transparency and honesty."
    },
    {
      icon: <ShieldCheck className="h-5 w-5" />,
      title: "Security",
      description: "We prioritize the security of our customers' investments through robust systems and compliance."
    },
    {
      icon: <Lightbulb className="h-5 w-5" />,
      title: "Innovation",
      description: "We continuously innovate to provide modern financial solutions that meet evolving needs."
    },
    {
      icon: <Heart className="h-5 w-5" />,
      title: "Customer Focus",
      description: "We put our customers at the center of everything we do, ensuring their financial success."
    }
  ];

  return (
    <section id="our-values" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-lightBlue text-brand-navy text-sm font-medium mb-4 animate-fade-in">
            Our Core Values
          </div>
          <h2 className="heading-lg text-gray-900 mb-6 animate-fade-in animate-delay-100">
            The Principles That Guide Us
          </h2>
          <p className="text-lg text-gray-600 animate-fade-in animate-delay-200">
            At ValutCrop, our core values define how we operate and serve our customers. These principles have been the foundation of our success for over a decade.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div 
              key={index} 
              className="bg-white rounded-lg shadow-sm border border-gray-100 p-8 hover:shadow-md transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center mb-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-brand-lightBlue flex items-center justify-center mr-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-display font-semibold text-gray-900">{value.title}</h3>
              </div>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-brand-navy text-white rounded-lg p-10 shadow-xl animate-fade-in animate-delay-500">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="heading-md mb-6">Our Commitment</h3>
            <p className="text-lg mb-0">
              "We are dedicated to providing financial solutions that empower our customers to achieve their goals while maintaining the highest standards of integrity, transparency, and service excellence."
            </p>
            <p className="mt-4 text-white/70 italic">— Rajiv Mehta, Founder & CEO</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurValues;
