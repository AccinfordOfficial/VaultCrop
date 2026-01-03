
import Services from "@/components/Sections/Services";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ServicesPage = () => {
  const location = useLocation();

  useEffect(() => {
    // Handle hash navigation after page loads
    if (location.hash) {
      const id = location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div className="flex flex-col pt-20">
      <Services />
    </div>
  );
};

export default ServicesPage;
