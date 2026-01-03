
import { useState } from "react";
import { ChevronDown, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is a chit fund?",
    answer: "A chit fund is a type of rotating savings and credit association where a group of individuals come together to save and borrow money. Members contribute a fixed amount periodically, and the collected sum (minus the organizer's commission) is awarded to one member at a time, either through an auction or by rotation."
  },
  {
    question: "How safe are ValutCrop's chit fund schemes?",
    answer: "ValutCrop's chit fund schemes are registered with the appropriate regulatory authorities and operate under strict compliance with the Chit Funds Act. We maintain transparent processes, provide regular updates to members, and ensure all transactions are properly documented, making our schemes a safe and reliable financial option."
  },
  {
    question: "What are the minimum and maximum contribution amounts?",
    answer: "Our chit fund schemes offer flexibility in contribution amounts to cater to different financial capacities. The minimum monthly contribution starts from ₹5,000, while the maximum can go up to ₹1,00,000, depending on the specific scheme. We have various options in between to suit your financial goals."
  },
  {
    question: "How long does a typical chit fund cycle last?",
    answer: "The duration of a chit fund cycle depends on the number of members in the group. Most of our schemes have 20-60 members, which means the cycle lasts for 20-60 months respectively. We offer various schemes with different durations to accommodate different financial planning timeframes."
  },
  {
    question: "What happens if I miss a monthly payment?",
    answer: "We understand that financial situations can change. If you miss a payment, a late fee will be applied. Persistent non-payment may affect your eligibility for future auctions and could potentially impact your credit with ValutCrop. We encourage members to communicate with us proactively if they anticipate payment difficulties."
  },
  {
    question: "Can I join a chit fund that has already started?",
    answer: "Yes, you can join an ongoing chit fund if there's a vacancy due to a member's exit. In such cases, you'll need to pay the contributions from the start of the cycle or make arrangements with the existing members. Please contact our customer service for available opportunities."
  },
  {
    question: "How do I participate in the auction process?",
    answer: "Auction participation is simple. Once you're a member of a chit fund, you'll receive notifications about upcoming auctions. You can submit your bid in person, through our mobile app, or via our website. The member willing to accept the highest discount (lowest amount) wins the auction and receives the fund for that month."
  },
  {
    question: "What loan options does ValutCrop offer?",
    answer: "We offer a variety of loan products including personal loans, business loans, gold loans, and property loans. Interest rates, loan amounts, and repayment tenures vary depending on the loan type and your eligibility. Our loan advisors can help you choose the best option based on your needs and financial situation."
  },
  {
    question: "What financial planning services does ValutCrop provide?",
    answer: "Our financial planning services include retirement planning, education funding, investment advisory, tax planning, and general financial goal setting. Our certified financial planners work with you to understand your objectives and create a personalized financial roadmap to help you achieve them."
  },
  {
    question: "How can I start investing with ValutCrop?",
    answer: "To start investing with ValutCrop, you can schedule a consultation with our investment advisors through our website, visit our nearest branch, or call our customer service. After understanding your investment goals, risk tolerance, and time horizon, we'll recommend suitable investment plans from our diverse portfolio of options."
  }
];

const FAQ = () => {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const handleExpand = (value: string) => {
    setExpandedItems((prev) => 
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  return (
    <section id="faqs" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-lightBlue text-brand-navy text-sm font-medium mb-4 animate-fade-in">
            FAQ
          </div>
          <h2 className="heading-lg text-gray-900 mb-6 animate-fade-in animate-delay-100">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 animate-fade-in animate-delay-200">
            Find answers to common questions about our services. If you don't see your question here, please contact us directly.
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <AccordionTrigger className="px-6 py-4 hover:no-underline">
                  <span className="font-display text-left text-lg font-medium text-gray-900">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4 text-gray-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          
          <div className="mt-10 text-center animate-fade-in animate-delay-500">
            <p className="text-gray-600 mb-4">
              Still have questions? Contact our support team for assistance.
            </p>
            <a 
              href="#contact" 
              className="inline-flex items-center text-brand-navy font-medium hover:text-brand-darkBlue transition-colors link-animation"
            >
              Get in touch
              <ChevronDown className="ml-1 h-4 w-4 rotate-[-90deg]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
