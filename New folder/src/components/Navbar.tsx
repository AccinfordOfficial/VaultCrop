
import { useState, useEffect } from "react";
import { 
  ChevronDown, 
  Menu,
  X 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import EnquiryModal from "./EnquiryModal";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const toggleServicesDropdown = () => setIsServicesOpen(!isServicesOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { 
      name: "Services", 
      href: "/services",
      dropdown: true,
      items: [
        { name: "Chit Funds", href: "/services#chit-funds" },
        { name: "Loans", href: "/services#loans" },
        { name: "Financial Planning", href: "/services#financial-planning" },
        { name: "Investment Plans", href: "/services#investment-plans" },
      ]
    },
    { name: "How Chits Work", href: "/how-chits-work" },
    { name: "Why Chit Fund?", href: "/why-chit-fund" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "FAQ's", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out py-3 border-b",
          isScrolled 
            ? "navbar-scrolled border-gray-200/50" 
            : "bg-dark border-transparent"
        )}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link 
            to="/" 
            className="text-brand-navy font-display text-xl font-bold flex items-center"
          >
            <img src="../../public/images/logo-transparent.png"/>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              link.dropdown ? (
                <div key={link.name} className="relative group">
                  <button 
                    onClick={toggleServicesDropdown}
                    className="flex items-center px-3 py-2 text-sm font-medium text-white hover:text-brand-navy transition-colors"
                  >
                    {link.name}
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </button>
                  
                  <div className={cn(
                    "absolute left-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 transition-all duration-200 transform origin-top-right",
                    isServicesOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
                  )}>
                    {link.items?.map((item) => (
                      <Link
                        key={item.name}
                        to={item.href}
                        className="block px-4 py-2 text-sm text-white-700 hover:bg-gray-100"
                        onClick={() => setIsServicesOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.name}
                  to={link.href}
                  className="px-3 py-2 text-sm font-medium text-white hover:text-brand-navy link-animation transition-colors"
                >
                  {link.name}
                </Link>
              )
            ))}
          </nav>

          {/* Enquiry Button */}
          <div className="hidden lg:block">
            <Button 
              onClick={toggleModal}
              className="bg-brand-navy hover:bg-brand-darkBlue text-white button-animation w-75"
            >
              Enquiry Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 rounded-md text-gray-700 hover:text-brand-navy hover:bg-gray-100"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={cn(
          "lg:hidden absolute top-full left-0 right-0 bg-white shadow-md border-t border-gray-200 transition-all duration-300 ease-in-out overflow-hidden",
          isMobileMenuOpen ? "max-h-[90vh] opacity-100" : "max-h-0 opacity-0"
        )}>
          <div className="px-4 py-2 space-y-1">
            {navLinks.map((link) => (
              <div key={link.name}>
                {link.dropdown ? (
                  <div>
                    <button 
                      onClick={toggleServicesDropdown}
                      className="w-full flex items-center justify-between py-3 px-3 text-base font-medium text-gray-700 hover:text-brand-navy hover:bg-gray-50 rounded-md"
                    >
                      {link.name}
                      <ChevronDown className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        isServicesOpen ? "rotate-180" : ""
                      )} />
                    </button>
                    
                    <div className={cn(
                      "pl-6 space-y-1 transition-all duration-200",
                      isServicesOpen ? "h-auto opacity-100 py-2" : "h-0 opacity-0 py-0 overflow-hidden"
                    )}>
                      {link.items?.map((item) => (
                        <Link
                          key={item.name}
                          to={item.href}
                          className="block py-2 px-3 text-sm text-gray-600 hover:text-brand-navy hover:bg-gray-50 rounded-md"
                          onClick={toggleMobileMenu}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    to={link.href}
                    className="block py-3 px-3 text-base font-medium text-gray-700 hover:text-brand-navy hover:bg-gray-50 rounded-md"
                    onClick={toggleMobileMenu}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
            
            {/* Mobile Enquiry Button */}
            <div className="pt-2 pb-3">
              <Button 
                onClick={() => {
                  toggleMobileMenu();
                  toggleModal();
                }}
                className="w-full bg-brand-navy hover:bg-brand-darkBlue text-white"
              >
                Enquiry
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Enquiry Modal */}
      <EnquiryModal isOpen={isModalOpen} onClose={toggleModal} />
    </>
  );
};

export default Navbar;
