
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Calculator, Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const ChitsCalculator = () => {
  const [chitAmount, setChitAmount] = useState(100000);
  const [memberCount, setMemberCount] = useState(20);
  const [commissionPercent, setCommissionPercent] = useState(5);
  const [averageDiscountPercent, setAverageDiscountPercent] = useState(15);
  
  // Calculate monthly contribution
  const commission = chitAmount * (commissionPercent / 100);
  const netChitAmount = chitAmount - commission;
  const monthlyContribution = chitAmount / memberCount;
  
  // Calculate potential return
  const averageDiscount = netChitAmount * (averageDiscountPercent / 100);
  const averageDiscountPerMember = averageDiscount / (memberCount - 1);
  const totalContribution = monthlyContribution * memberCount;
  const potentialReturn = averageDiscountPerMember * (memberCount - 1) / totalContribution * 100;

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-lightBlue text-orange-700 text-sm font-medium mb-4 animate-fade-in">
            Financial Planning
          </div>
          <h2 className="heading-lg text-gray-900 mb-6 animate-fade-in animate-delay-100">
            Chit Fund Calculator
          </h2>
          <p className="text-lg text-gray-600 animate-fade-in animate-delay-200">
            Use our calculator to estimate your monthly contributions and potential returns from participating in a chit fund scheme.
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-md border border-gray-200 max-w-4xl mx-auto animate-fade-in animate-delay-300">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 bg-gradient-to-br bg-blue01 text-white rounded-tl-xl rounded-bl-xl">
              <div className="flex items-center mb-6">
                <Calculator className="h-8 w-8 mr-3" />
                <h3 className="text-2xl font-display font-semibold">Input Parameters</h3>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="chit-amount" className="text-white">
                      Chit Amount
                    </Label>
                    <span className="text-sm text-white/80">₹{chitAmount.toLocaleString()}</span>
                  </div>
                  <Slider
                    id="chit-amount"
                    min={50000}
                    max={1000000}
                    step={10000}
                    value={[chitAmount]}
                    onValueChange={(value) => setChitAmount(value[0])}
                    className="my-5"
                  />
                  <div className="flex justify-between text-xs text-white/70">
                    <span>₹50,000</span>
                    <span>₹1,000,000</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="member-count" className="text-white">
                      Number of Members
                    </Label>
                    <span className="text-sm text-white/80">{memberCount}</span>
                  </div>
                  <Slider
                    id="member-count"
                    min={10}
                    max={60}
                    step={1}
                    value={[memberCount]}
                    onValueChange={(value) => setMemberCount(value[0])}
                    className="my-5"
                  />
                  <div className="flex justify-between text-xs text-white/70">
                    <span>10</span>
                    <span>60</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Label htmlFor="commission" className="text-white mr-2">
                        Foreman Commission
                      </Label>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Info className="h-4 w-4 text-white/70" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="w-56">The commission charged by the chit fund organizer (foreman), typically 5%</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <span className="text-sm text-white/80">{commissionPercent}%</span>
                  </div>
                  <Slider
                    id="commission"
                    min={1}
                    max={10}
                    step={0.5}
                    value={[commissionPercent]}
                    onValueChange={(value) => setCommissionPercent(value[0])}
                    className="my-5"
                  />
                  <div className="flex justify-between text-xs text-white/70">
                    <span>1%</span>
                    <span>10%</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Label htmlFor="discount" className="text-white mr-2">
                        Average Auction Discount
                      </Label>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Info className="h-4 w-4 text-white/70" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="w-56">The average discount bid in auctions, which determines the dividend for members</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <span className="text-sm text-white/80">{averageDiscountPercent}%</span>
                  </div>
                  <Slider
                    id="discount"
                    min={5}
                    max={30}
                    step={1}
                    value={[averageDiscountPercent]}
                    onValueChange={(value) => setAverageDiscountPercent(value[0])}
                    className="my-5"
                  />
                  <div className="flex justify-between text-xs text-white/70">
                    <span>5%</span>
                    <span>30%</span>
                  </div>

                  
                </div>
              </div>
              <div className="mb-2">
                <img src="../../../public/images/logo_business_card.jpg" />
              </div>
            </div>
            
            <div className="p-8">
              <h3 className="text-2xl font-display font-semibold text-gray-900 mb-6">Results</h3>
              
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-sm text-gray-500 mb-1">Monthly Contribution</div>
                  <div className="text-3xl font-display font-bold text-orange-700">₹{monthlyContribution.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-sm text-gray-500 mb-1">Chit Duration</div>
                  <div className="text-3xl font-display font-bold text-orange-700">{memberCount} Months</div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-sm text-gray-500 mb-1">Net Chit Amount (After Commission)</div>
                  <div className="text-3xl font-display font-bold text-orange-700">₹{netChitAmount.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                </div>
                
                <div className="bg-brand-lightBlue/30 rounded-lg p-4">
                  <div className="text-sm text-gray-600 mb-1">Potential Annual Return (Approx.)</div>
                  <div className="text-3xl font-display font-bold text-brand-gold">{potentialReturn.toFixed(2)}%</div>
                  <div className="text-xs text-gray-500 mt-2">
                    Based on average auction discount and assuming you don't win the auction
                  </div>
                </div>

                
              </div>
              
              <div className="mt-8">
                <p className="text-sm text-gray-500 mb-6">
                  This calculator provides estimates only. Actual returns may vary based on auction dynamics and when you receive the pot.
                </p>
                <Button className="w-full bg-brand-navy hover:bg-brand-darkBlue text-white button-animation">
                  Talk to a Financial Advisor
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChitsCalculator;
