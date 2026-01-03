
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const benefits = [
  {
    title: "Disciplined Savings",
    description: "Chit funds encourage regular savings through fixed monthly contributions, helping build financial discipline."
  },
  {
    title: "Access to Funds",
    description: "Get access to a lump sum amount when needed, without the high interest rates associated with traditional loans."
  },
  {
    title: "Dual Benefits",
    description: "Enjoy the benefits of both savings and credit instruments in a single financial product."
  },
  {
    title: "Community Support",
    description: "Be part of a financial community where members support each other's financial goals."
  },
  {
    title: "Attractive Returns",
    description: "Potentially earn higher returns compared to traditional savings accounts through dividend distributions."
  },
  {
    title: "Flexible Payouts",
    description: "Choose when to receive your payout based on your financial needs through the auction process."
  }
];

const comparisons = [
  {
    option: "Chit Funds",
    advantages: [
      "Dual benefit of savings and credit",
      "Flexible access to funds",
      "Potential for higher returns",
      "Community-based financial solution",
      "No collateral required for most schemes"
    ]
  },
  {
    option: "Fixed Deposits",
    advantages: [
      "Guaranteed returns",
      "Low risk",
      "Easy to understand",
      "Predictable maturity amount",
      "No monthly commitment"
    ]
  },
  {
    option: "Recurring Deposits",
    advantages: [
      "Disciplined savings",
      "Fixed returns",
      "Low risk",
      "Simple structure",
      "No auction process"
    ]
  },
  {
    option: "Mutual Funds",
    advantages: [
      "Professional management",
      "Diversification",
      "Potential for higher returns",
      "Liquidity",
      "Wide range of investment options"
    ]
  }
];

const WhyChitFund = () => {
  return (
    <section id="why-chit-fund" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-white text-brand-navy text-sm font-medium mb-4 animate-fade-in">Benefits</div>
          <h2 className="heading-lg text-gray-900 mb-6 animate-fade-in animate-delay-100">Why Choose Chit Funds?</h2>
          <p className="text-lg text-gray-600 animate-fade-in animate-delay-200">
            Chit funds offer unique advantages over traditional financial instruments. Discover why thousands of customers trust ValutCrop for their financial needs.
          </p>
        </div>
        
        {/* Benefits Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start mb-4">
                <CheckCircle2 className="h-6 w-6 text-orange-500 mr-3 flex-shrink-0" />
                <h3 className="text-xl font-display font-semibold text-gray-900">{benefit.title}</h3>
              </div>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
        
        {/* Comparison Table */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden animate-fade-in animate-delay-300">
          <div className="px-6 py-4 bg-blue01">
            <h3 className="text-xl font-display font-semibold text-white">Comparing Chit Funds with Other Investment Options</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Investment Option
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Key Advantages
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {comparisons.map((item, index) => (
                  <tr key={index} className={index === 0 ? "bg-brand-lightBlue/30" : ""}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {item.option}
                    </td>
                    <td className="px-6 py-4">
                      <ul className="list-disc pl-5 space-y-1">
                        {item.advantages.map((advantage, i) => (
                          <li key={i} className="text-sm text-gray-600">
                            {advantage}
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        {/* Testimonial Feature */}
        <div className="mt-16 bg-white rounded-xl overflow-hidden shadow-lg animate-fade-in animate-delay-400">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <div className="mb-4">
                <svg width="96" height="36" viewBox="0 0 96 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14 8H8V26H26V20H14V8Z" fill="#0A2463" />
                  <path d="M14 8H20V14H14V8Z" fill="#D4AF37" />
                  <path d="M60 8H54V26H72V20H60V8Z" fill="#0A2463" />
                  <path d="M60 8H66V14H60V8Z" fill="#D4AF37" />
                </svg>
              </div>
              <p className="text-lg italic text-gray-600 mb-6">
                "Joining ValutCrop's chit fund scheme has been one of my best financial decisions. The disciplined saving approach helped me accumulate funds for my daughter's education, and the team's transparency and support made the entire experience hassle-free."
              </p>
              <div>
                <p className="font-medium text-gray-900">Rajesh Kumar</p>
                <p className="text-sm text-gray-500">ValutCrop Customer for 5 years</p>
              </div>
            </div>
            <div className="relative hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=3387&auto=format&fit=crop" 
                alt="Satisfied Customer" 
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r white to-transparent"></div>
            </div>
          </div>
        </div>
        
        {/* CTA */}
        <div className="text-center mt-16 animate-fade-in animate-delay-500">
          <Button 
            size="lg"
            className="bg-brand-navy hover:bg-brand-darkBlue text-white shadow-md button-animation"
            onClick={() => {
              const element = document.getElementById('enquiry-modal');
              if (element) {
                element.click();
              }
            }}
          >
            Start Your Chit Fund Today
          </Button>
        </div>
      </div>
    </section>
  );
};

export default WhyChitFund;
