
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ChitFundComparison = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-lightBlue text-brand-navy text-sm font-medium mb-4 animate-fade-in">
            Comparative Analysis
          </div>
          <h2 className="heading-lg text-gray-900 mb-6 animate-fade-in animate-delay-100">
            How Chit Funds Compare to Other Financial Products
          </h2>
          <p className="text-lg text-gray-600 animate-fade-in animate-delay-200">
            Understanding how chit funds stack up against other financial instruments can help you make an informed decision. Here's a comprehensive comparison.
          </p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] bg-white rounded-lg shadow-md animate-fade-in animate-delay-300">
            <thead>
              <tr className="bg-brand-navy text-white">
                <th className="px-6 py-4 text-left">Features</th>
                <th className="px-6 py-4 text-center">Chit Funds</th>
                <th className="px-6 py-4 text-center">Fixed Deposits</th>
                <th className="px-6 py-4 text-center">Mutual Funds</th>
                <th className="px-6 py-4 text-center">Personal Loans</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 font-medium">Returns</td>
                <td className="px-6 py-4 text-center">Variable (10-15% potential)</td>
                <td className="px-6 py-4 text-center">Fixed (4-7%)</td>
                <td className="px-6 py-4 text-center">Market-based (variable)</td>
                <td className="px-6 py-4 text-center">Not applicable</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-6 py-4 font-medium">Access to Funds</td>
                <td className="px-6 py-4 text-center">Through auction or by turn</td>
                <td className="px-6 py-4 text-center">After maturity (or penalties)</td>
                <td className="px-6 py-4 text-center">Anytime (exit load may apply)</td>
                <td className="px-6 py-4 text-center">Upfront lump sum</td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-medium">Risk Level</td>
                <td className="px-6 py-4 text-center">Low to Moderate</td>
                <td className="px-6 py-4 text-center">Very Low</td>
                <td className="px-6 py-4 text-center">Moderate to High</td>
                <td className="px-6 py-4 text-center">Not applicable</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-6 py-4 font-medium">Regular Savings Discipline</td>
                <td className="px-6 py-4 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                <td className="px-6 py-4 text-center"><X className="h-5 w-5 text-red-500 mx-auto" /></td>
                <td className="px-6 py-4 text-center">Optional (SIP)</td>
                <td className="px-6 py-4 text-center"><X className="h-5 w-5 text-red-500 mx-auto" /></td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-medium">Dual Benefit (Saving & Credit)</td>
                <td className="px-6 py-4 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                <td className="px-6 py-4 text-center"><X className="h-5 w-5 text-red-500 mx-auto" /></td>
                <td className="px-6 py-4 text-center"><X className="h-5 w-5 text-red-500 mx-auto" /></td>
                <td className="px-6 py-4 text-center"><X className="h-5 w-5 text-red-500 mx-auto" /></td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-6 py-4 font-medium">Tax Benefits</td>
                <td className="px-6 py-4 text-center">Limited</td>
                <td className="px-6 py-4 text-center">TDS applicable</td>
                <td className="px-6 py-4 text-center">ELSS funds offer tax benefits</td>
                <td className="px-6 py-4 text-center">None</td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-medium">Interest Rates/Costs</td>
                <td className="px-6 py-4 text-center">Dividend based on auction</td>
                <td className="px-6 py-4 text-center">4-7% p.a.</td>
                <td className="px-6 py-4 text-center">Market returns</td>
                <td className="px-6 py-4 text-center">10-24% p.a.</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div className="mt-16 bg-white rounded-lg shadow-md p-8 animate-fade-in animate-delay-400">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="heading-md text-gray-900 mb-4">The ValutCrop Advantage</h3>
              <p className="text-gray-600 mb-6">
                While chit funds offer unique benefits compared to other financial instruments, ValutCrop takes it a step further with our transparent processes, excellent customer service, and innovative digital solutions.
              </p>
              <div className="space-y-3">
                <div className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                  <p className="text-gray-600">Registered and regulated under the Chit Funds Act</p>
                </div>
                <div className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                  <p className="text-gray-600">Transparent auction process with real-time updates</p>
                </div>
                <div className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                  <p className="text-gray-600">Digital access to your chit fund subscriptions</p>
                </div>
                <div className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                  <p className="text-gray-600">Expert financial advisors to guide your decisions</p>
                </div>
              </div>
              <div className="mt-8">
                <Button asChild className="bg-brand-navy hover:bg-brand-darkBlue text-white button-animation">
                  <Link to="/how-chits-work">Learn How Chits Work</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-4 -right-4 w-full h-full border-2 border-brand-gold rounded-xl"></div>
              <div className="relative z-10 rounded-xl overflow-hidden shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2574&auto=format&fit=crop" 
                  alt="ValutCrop Digital Experience" 
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChitFundComparison;
