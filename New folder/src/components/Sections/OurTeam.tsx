
import { cn } from "@/lib/utils";
import { Linkedin, Mail, Phone } from "lucide-react";

const OurTeam = () => {
  const executiveTeam = [
    {
      name: "Rajiv Mehta",
      position: "Founder & CEO",
      bio: "With over 25 years of experience in the financial sector, Rajiv founded ValutCrop with a vision to make financial services accessible to all.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2574&auto=format&fit=crop"
    },
    {
      name: "Priya Sharma",
      position: "Chief Operating Officer",
      bio: "Priya oversees all operational aspects of ValutCrop, ensuring smooth functioning and excellent service delivery to our customers.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop"
    },
    {
      name: "Vikram Joshi",
      position: "Chief Financial Officer",
      bio: "Vikram brings his expertise in financial management to ensure ValutCrop's financial health and growth strategies.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=2574&auto=format&fit=crop"
    }
  ];

  const departmentHeads = [
    {
      name: "Neha Patil",
      position: "Head of Customer Relations",
      bio: "Neha ensures that our customers receive exceptional service and their concerns are addressed promptly.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=2522&auto=format&fit=crop"
    },
    {
      name: "Arjun Kapoor",
      position: "Head of Investment Planning",
      bio: "Arjun leads our team of investment advisors, helping customers make informed decisions about their financial future.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2370&auto=format&fit=crop"
    },
    {
      name: "Sunita Reddy",
      position: "Head of Legal Compliance",
      bio: "Sunita ensures that all our operations comply with regulatory requirements and industry standards.",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=2370&auto=format&fit=crop"
    },
    {
      name: "Rahul Singh",
      position: "Head of Technology",
      bio: "Rahul oversees our digital infrastructure, ensuring secure and seamless online services for our customers.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2574&auto=format&fit=crop"
    }
  ];

  return (
    <section id="our-team" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-lightBlue text-brand-navy text-sm font-medium mb-4 animate-fade-in">
            Meet Our Team
          </div>
          <h2 className="heading-lg text-gray-900 mb-6 animate-fade-in animate-delay-100">
            The People Behind ValutCrop
          </h2>
          <p className="text-lg text-gray-600 animate-fade-in animate-delay-200">
            Our team of experienced professionals is dedicated to providing you with the best financial services. Meet the experts who make ValutCrop a trusted name in the industry.
          </p>
        </div>
        
        {/* Executive Team */}
        <h3 className="text-2xl font-display font-semibold text-center mb-10 animate-fade-in animate-delay-300">Executive Leadership</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {executiveTeam.map((member, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group animate-fade-in"
              style={{ animationDelay: `${300 + index * 100}ms` }}
            >
              <div className="aspect-w-3 aspect-h-4 relative">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 to-transparent"></div>
                <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <a href="#" className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors">
                    <Linkedin className="h-5 w-5 text-brand-navy" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors">
                    <Mail className="h-5 w-5 text-brand-navy" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors">
                    <Phone className="h-5 w-5 text-brand-navy" />
                  </a>
                </div>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-display font-semibold text-gray-900">{member.name}</h4>
                <p className="text-brand-gold font-medium mb-3">{member.position}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Department Heads */}
        <h3 className="text-2xl font-display font-semibold text-center mb-10 mt-16 animate-fade-in animate-delay-600">Department Leaders</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {departmentHeads.map((member, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${600 + index * 100}ms` }}
            >
              <div className="aspect-w-1 aspect-h-1 relative">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-4">
                <h4 className="text-lg font-display font-semibold text-gray-900">{member.name}</h4>
                <p className="text-brand-gold text-sm font-medium mb-2">{member.position}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Team Culture */}
        <div className="mt-20 bg-brand-lightBlue/30 rounded-xl p-8 animate-fade-in animate-delay-800">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="heading-md text-gray-900 mb-4">Our Culture</h3>
              <p className="text-gray-600 mb-4">
                At ValutCrop, we foster a culture of innovation, integrity, and customer-centricity. We believe in empowering our employees to deliver exceptional service while growing professionally.
              </p>
              <p className="text-gray-600">
                Our collaborative work environment encourages open communication, continuous learning, and a shared commitment to our customers' financial success.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1560439514-4e9645039924?q=80&w=2370&auto=format&fit=crop" 
                  alt="ValutCrop Team Culture" 
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurTeam;
