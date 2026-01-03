
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ChitsFAQ = () => {
  const faqs = [
    {
      question: "Is it safe to invest in chit funds?",
      answer: "Yes, chit funds registered under the Chit Funds Act and operated by reputable companies like ValutCrop are safe investments. We adhere to strict regulatory guidelines, maintain transparent processes, and have built trust with thousands of customers over the years."
    },
    {
      question: "What happens if I miss a monthly payment?",
      answer: "If you miss a monthly payment, you'll typically be charged a late fee. Persistent non-payment may affect your eligibility to participate in auctions and could potentially impact your standing within the group. We recommend setting up automatic payments to avoid missing installments."
    },
    {
      question: "Can I exit a chit fund before the end of the cycle?",
      answer: "While it's possible to exit a chit fund before the cycle ends, it involves finding a replacement subscriber who takes over your position. This process may involve administrative fees and is subject to the approval of the foreman and other group members. It's best to join a chit fund with the intention of completing the full cycle."
    },
    {
      question: "How are auction winners determined?",
      answer: "Auction winners are determined based on who offers the highest discount on the pot. For example, if the pot is ₹1,00,000, a member might bid to take ₹85,000 (a 15% discount). The member offering the highest discount wins the auction. The discount amount is then distributed as a dividend among all members."
    },
    {
      question: "Do I need to attend auctions in person?",
      answer: "No, ValutCrop offers multiple ways to participate in auctions. You can attend in person, bid through our mobile app, or use our website. We'll notify you about upcoming auctions so you can choose the most convenient participation method."
    },
    {
      question: "What documents do I need to join a chit fund?",
      answer: "To join a chit fund, you typically need proof of identity (Aadhar card, PAN card, voter ID), proof of address (utility bills, bank statements), passport-sized photographs, and sometimes income proof. The exact requirements may vary based on the chit amount and specific scheme."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-lightBlue text-brand-navy text-sm font-medium mb-4 animate-fade-in">
            Common Questions
          </div>
          <h2 className="heading-lg text-gray-900 mb-6 animate-fade-in animate-delay-100">
            Frequently Asked Questions About Chit Funds
          </h2>
          <p className="text-lg text-gray-600 animate-fade-in animate-delay-200">
            Get answers to the most common questions about chit funds and how they work. If you don't find what you're looking for, feel free to contact us.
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
              Have more questions about chit funds or our services?
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild variant="outline" className="border-brand-navy bg-brand-darkBlue text-brand-navy hover:bg-brand-lightBlue/20">
                <Link to="/faq">View All FAQs</Link>
              </Button>
              <Button asChild className="bg-brand-navy hover:bg-brand-darkBlue text-white button-animation">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChitsFAQ;
