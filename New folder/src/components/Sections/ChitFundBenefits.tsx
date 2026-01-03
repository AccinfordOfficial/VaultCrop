
import { CheckCircle } from "lucide-react";

const ChitFundBenefits = () => {
  const benefits = [
    {
      title: "Financial Discipline",
      description: "Chit funds encourage regular saving habits through fixed monthly contributions, helping you develop financial discipline over time.",
      icon: <CheckCircle className="h-6 w-6 text-green-500" />
    },
    {
      title: "Emergency Fund Access",
      description: "When unexpected expenses arise, chit funds provide a way to access funds through the auction process without going through lengthy loan approval processes.",
      icon: <CheckCircle className="h-6 w-6 text-green-500" />
    },
    {
      title: "Goal-Based Savings",
      description: "Plan for specific financial goals like education, home improvements, or business expansion with a structured savings approach.",
      icon: <CheckCircle className="h-6 w-6 text-green-500" />
    },
    {
      title: "Competitive Returns",
      description: "Earn potentially higher returns compared to traditional savings accounts through the dividend distribution from auction discounts.",
      icon: <CheckCircle className="h-6 w-6 text-green-500" />
    },
    {
      title: "Community Network",
      description: "Become part of a community of like-minded individuals with similar financial goals, creating valuable networking opportunities.",
      icon: <CheckCircle className="h-6 w-6 text-green-500" />
    },
    {
      title: "No Credit Checks",
      description: "Access funds without the stringent credit checks required by traditional banking institutions, making it accessible to more people.",
      icon: <CheckCircle className="h-6 w-6 text-green-500" />
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-lightBlue text-brand-navy text-sm font-medium mb-4 animate-fade-in">
            Key Advantages
          </div>
          <h2 className="heading-lg text-gray-900 mb-6 animate-fade-in animate-delay-100">
            Benefits of Participating in Chit Funds
          </h2>
          <p className="text-lg text-gray-600 animate-fade-in animate-delay-200">
            Chit funds offer unique advantages that distinguish them from conventional financial products. Here's why they might be the right choice for your financial journey.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1 mr-4">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="text-xl font-display font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-gradient-to-r from-brand-navy to-brand-darkBlue text-white rounded-lg p-10 shadow-xl animate-fade-in animate-delay-600">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="heading-md mb-6">Real Success Stories</h3>
            <div className="relative">
              <svg className="absolute top-0 left-0 h-16 w-16 text-white/20 transform -translate-x-1/2 -translate-y-1/2" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
                <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
              </svg>
              <p className="text-lg italic relative z-10">
                "Joining ValutCrop's chit fund scheme helped me save for my daughter's education in a disciplined way. When the time came, I was able to win an auction and secure the funds I needed, exactly when I needed them."
              </p>
              <p className="mt-4 font-medium">— Meera Patel, Member since 2017</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChitFundBenefits;
