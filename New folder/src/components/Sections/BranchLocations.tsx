
import { MapPin, Clock, Phone } from "lucide-react";

const BranchLocations = () => {
  const branches = [
    {
      name: "Mumbai Headquarters",
      address: "123 Finance Street, Business District, Mumbai 400001, India",
      phone: "+91 2234 567890",
      hours: "Mon-Fri: 9:00 AM - 6:00 PM | Sat: 10:00 AM - 2:00 PM",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60341.50155773744!2d72.84117595!3d19.0525255!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1628501215431!5m2!1sen!2sin"
    },
    {
      name: "Delhi Branch",
      address: "45 Financial Square, Connaught Place, New Delhi 110001, India",
      phone: "+91 1134 567890",
      hours: "Mon-Fri: 9:00 AM - 6:00 PM | Sat: 10:00 AM - 2:00 PM",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56053.07061447883!2d77.18939799999999!3d28.613939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sDelhi!5e0!3m2!1sen!2sin!4v1628501269200!5m2!1sen!2sin"
    },
    {
      name: "Bangalore Branch",
      address: "789 Tech Park, Electronic City, Bangalore 560100, India",
      phone: "+91 8034 567890",
      hours: "Mon-Fri: 9:00 AM - 6:00 PM | Sat: 10:00 AM - 2:00 PM",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124422.85311329515!2d77.50395474999999!3d12.954294650000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1628501320467!5m2!1sen!2sin"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-lightBlue text-brand-navy text-sm font-medium mb-4 animate-fade-in">
            Our Locations
          </div>
          <h2 className="heading-lg text-gray-900 mb-6 animate-fade-in animate-delay-100">
            Visit Our Branches
          </h2>
          <p className="text-lg text-gray-600 animate-fade-in animate-delay-200">
            ValutCrop has a growing network of branches across India. Visit our nearest location to learn more about our services or speak with a financial advisor.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {branches.map((branch, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="h-48 relative">
                <iframe
                  src={branch.mapUrl}
                  className="absolute inset-0 w-full h-full"
                  frameBorder="0"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  aria-hidden="false"
                  tabIndex={0}
                  title={`${branch.name} Location`}
                ></iframe>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-display font-semibold text-gray-900 mb-4">{branch.name}</h3>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-brand-navy mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-600">{branch.address}</p>
                  </div>
                  <div className="flex items-start">
                    <Phone className="h-5 w-5 text-brand-navy mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-600">{branch.phone}</p>
                  </div>
                  <div className="flex items-start">
                    <Clock className="h-5 w-5 text-brand-navy mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-600">{branch.hours}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center animate-fade-in animate-delay-500">
          <p className="text-lg text-gray-600 mb-4">
            We also offer virtual consultations for customers who prefer to connect remotely.
          </p>
          <a 
            href="tel:+911234567890" 
            className="inline-flex items-center text-brand-darkBlue font-medium hover:text-brand-darkBlue transition-colors"
          >
            <Phone className="mr-2 h-4 w-4" />
            Call our central helpline: +91-88863 99959
          </a>
        </div>
      </div>
    </section>
  );
};

export default BranchLocations;
