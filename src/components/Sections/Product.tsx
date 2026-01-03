import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { FaCoins, FaHandHoldingUsd, FaBuilding, FaMoneyCheckAlt, FaPiggyBank, FaBalanceScale, FaCreditCard, FaUserTie, FaChartLine } from "react-icons/fa";

const products = [
  { name: "Finance Software", icon: <FaCoins /> },
  { name: "Loan Software", icon: <FaHandHoldingUsd /> },
  { name: "NBFC Software", icon: <FaBuilding /> },
  { name: "Money Lending Software", icon: <FaMoneyCheckAlt /> },
  { name: "Microfinance Software", icon: <FaPiggyBank /> },
  { name: "Gold Loan Software", icon: <FaBalanceScale /> },
  { name: "Loan Management Software", icon: <FaCreditCard /> },
  { name: "Loan DSA Software", icon: <FaUserTie /> },
  { name: "Loan Lead Management Software", icon: <FaChartLine /> },
];

export default function FinancePage() {
  return (
    <div className="min-h-screen bg-gray-100 p-10 mb-40">
      <div className="text-center mb-10">
      <h2 className="heading-lg text-gray-900 mb-6 animate-fade-in animate-delay-100">Empowering Finance Business - With Innovative Finance Software</h2>
          <p className="text-lg text-gray-600 animate-fade-in animate-delay-200">Get flat 50% on our industry of any software</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product, index) => (
          <motion.div 
            key={index} 
            initial={{ opacity: 0, y: 50 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="p-6 bg-white shadow-lg rounded-xl flex flex-col items-center text-center hover:shadow-2xl transition duration-300">
              <div className="text-5xl text-orange-700 mb-4">{product.icon}</div>
              <CardContent>
                <h2 className="text-lg font-semibold text-gray-800">{product.name}</h2>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}